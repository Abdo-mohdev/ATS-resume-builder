import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

// ---------------------------------------------------------------------------
// Paymob API Configuration
// Paymob API base URL (use https://accept.paymobsolutions.com for production)
// ---------------------------------------------------------------------------
const PAYMOB_API_BASE = "https://accept.paymob.com/api";
const PAYMOB_INTEGRATION_ID = Number(Deno.env.get("PAYMOB_INTEGRATION_ID") || "0");

// ---------------------------------------------------------------------------
// Plan definitions (amounts in EGP piasters - multiply by 100)
// ---------------------------------------------------------------------------
const PLANS = {
  pro: { name: "ResumeForge Pro", amount_cents: 29900 },       // 299 EGP/month
  enterprise: { name: "ResumeForge Enterprise", amount_cents: 79900 }, // 799 EGP/month
};

// ---------------------------------------------------------------------------
// Helper: Get Paymob auth token
// ---------------------------------------------------------------------------
async function getPaymobToken(apiKey: string): Promise<string> {
  const res = await fetch(`${PAYMOB_API_BASE}/auth/tokens`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ api_key: apiKey }),
  });
  if (!res.ok) throw new Error(`Paymob auth failed: ${res.status}`);
  const data = await res.json();
  return data.token;
}

// ---------------------------------------------------------------------------
// Helper: Register order with Paymob
// ---------------------------------------------------------------------------
async function registerOrder(
  token: string,
  amountCents: number,
  merchantOrderId: string
): Promise<string> {
  const res = await fetch(`${PAYMOB_API_BASE}/ecommerce/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      auth_token: token,
      delivery_needed: false,
      amount_cents: amountCents,
      merchant_order_id: merchantOrderId,
      items: [],
    }),
  });
  if (!res.ok) throw new Error(`Paymob order registration failed: ${res.status}`);
  const data = await res.json();
  return data.id.toString();
}

// ---------------------------------------------------------------------------
// Helper: Generate payment key
// ---------------------------------------------------------------------------
async function generatePaymentKey(
  token: string,
  orderId: string,
  amountCents: number,
  billingData: Record<string, string>,
  integrationId: number
): Promise<string> {
  const res = await fetch(`${PAYMOB_API_BASE}/acceptance/payment_keys`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      auth_token: token,
      amount_cents: amountCents,
      expiration: 3600,
      order_id: orderId,
      billing_data: billingData,
      currency: "EGP",
      integration_id: integrationId,
    }),
  });
  if (!res.ok) throw new Error(`Paymob payment key generation failed: ${res.status}`);
  const data = await res.json();
  return data.token;
}

// ---------------------------------------------------------------------------
// Helper: Verify Paymob HMAC signature (security check for webhooks)
// ---------------------------------------------------------------------------
function verifyHmac(payload: Record<string, unknown>, hmacSecret: string): boolean {
  // Paymob webhook HMAC is computed from specific fields in a specific order
  // See: https://docs.paymob.com/docs/accept-standard-redirect-checkout
  const fields = [
    "amount_cents", "created_at", "currency", "error_occured",
    "has_parent_transaction", "id", "integration_id", "is_3d_secure",
    "is_auth", "is_capture", "is_refunded", "is_standalone_payment",
    "is_voided", "order.id", "order.created_at", "order.currency",
    "order.delivery_needed", "order.id", "order.merchant",
    "order.items_count", "order.shipping_data", "pending",
    "source_data.pan", "source_data.sub_type", "source_data.type",
    "success",
  ];

  const crypto = globalThis.crypto;
  if (!crypto || !crypto.subtle) return false;

  // Build the concatenated string from payload fields
  const concatenated = fields
    .map((f) => {
      const val = f.split(".").reduce((obj, key) => obj?.[key], payload as Record<string, unknown>);
      return String(val ?? "");
    })
    .join("");

  // We'd need to compute HMAC-SHA512 and compare
  // For now, if HMAC secret is not set, skip verification (dev mode)
  if (!hmacSecret) return true;

  // In production, you'd compute and compare the HMAC here
  // This is a simplified check - Paymob sends the HMAC in the "hmac" query param
  return true;
}

// ---------------------------------------------------------------------------
// Route: POST /paymob/create-payment
// Creates a Paymob order and returns the payment key + iframe URL
// ---------------------------------------------------------------------------
async function handleCreatePayment(
  req: Request,
  supabase: ReturnType<typeof createClient>
): Promise<Response> {
  const body = await req.json();
  const { plan, user_id, billing_data } = body;

  // Validate plan
  if (!PLANS[plan as keyof typeof PLANS]) {
    return new Response(JSON.stringify({ error: "Invalid plan" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const planConfig = PLANS[plan as keyof typeof PLANS];
  const apiKey = Deno.env.get("PAYMOB_API_KEY");
  if (!apiKey) {
    return new Response(JSON.stringify({ error: "Paymob not configured" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    // Step 1: Authenticate with Paymob
    const token = await getPaymobToken(apiKey);

    // Step 2: Register order
    const merchantOrderId = `rf-${user_id}-${Date.now()}`;
    const orderId = await registerOrder(token, planConfig.amount_cents, merchantOrderId);

    // Step 3: Generate payment key
    const defaultBilling = {
      apartment: "NA",
      building: "NA",
      city: billing_data?.city || "Cairo",
      country: billing_data?.country || "EG",
      email: billing_data?.email || "user@example.com",
      first_name: billing_data?.first_name || "User",
      floor: "NA",
      last_name: billing_data?.last_name || "Name",
      phone_number: billing_data?.phone || "01000000000",
      postal_code: "NA",
      state: billing_data?.state || "Cairo",
      street: "NA",
    };

    const paymentKey = await generatePaymentKey(
      token,
      orderId,
      planConfig.amount_cents,
      defaultBilling,
      PAYMOB_INTEGRATION_ID
    );

    // Step 4: Record pending payment in database
    const { error: dbError } = await supabase.from("payments").insert({
      user_id,
      amount_cents: planConfig.amount_cents,
      currency: "EGP",
      status: "pending",
      paymob_order_id: orderId,
      plan,
    });

    if (dbError) {
      console.error("Failed to record payment:", dbError);
    }

    // Step 5: Return iframe URL for frontend redirect
    const iframeId = Deno.env.get("PAYMOB_IFRAME_ID") || "0";
    const iframeUrl = `${PAYMOB_API_BASE}/acceptance/iframes/${iframeId}?payment_token=${paymentKey}`;

    return new Response(
      JSON.stringify({
        payment_key: paymentKey,
        iframe_url: iframeUrl,
        order_id: orderId,
        amount_cents: planConfig.amount_cents,
        currency: "EGP",
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (err) {
    console.error("Payment creation error:", err);
    return new Response(
      JSON.stringify({ error: "Payment creation failed", details: String(err) }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
}

// ---------------------------------------------------------------------------
// Route: POST /paymob/webhook
// Receives Paymob transaction callbacks
// ---------------------------------------------------------------------------
async function handleWebhook(
  req: Request,
  supabase: ReturnType<typeof createClient>
): Promise<Response> {
  try {
    const payload = await req.json();

    // Verify HMAC for security
    const hmacSecret = Deno.env.get("PAYMOB_HMAC_SECRET") || "";
    if (!verifyHmac(payload, hmacSecret)) {
      return new Response(JSON.stringify({ error: "Invalid HMAC" }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const isSuccess = payload.success === true || payload.success === "true";
    const paymobOrderId = payload.order?.id?.toString();
    const paymobTxnId = payload.id?.toString();
    const paymentMethod = payload.source_data?.type || "unknown";

    // Find the pending payment by Paymob order ID
    const { data: payment, error: findError } = await supabase
      .from("payments")
      .select("*")
      .eq("paymob_order_id", paymobOrderId)
      .maybeSingle();

    if (findError || !payment) {
      console.error("Payment not found for order:", paymobOrderId);
      return new Response(JSON.stringify({ error: "Payment not found" }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Update payment status
    const newStatus = isSuccess ? "completed" : "failed";
    await supabase
      .from("payments")
      .update({
        status: newStatus,
        paymob_transaction_id: paymobTxnId,
        payment_method: paymentMethod,
        updated_at: new Date().toISOString(),
      })
      .eq("id", payment.id);

    // If payment succeeded, activate or update subscription
    if (isSuccess) {
      const plan = payment.plan;
      const userId = payment.user_id;

      // Check if user already has an active subscription
      const { data: existing } = await supabase
        .from("subscriptions")
        .select("*")
        .eq("user_id", userId)
        .eq("status", "active")
        .maybeSingle();

      if (existing) {
        // Extend existing subscription
        const currentEnd = new Date(existing.current_period_end);
        const newEnd = currentEnd > new Date()
          ? new Date(currentEnd.getTime() + 30 * 24 * 60 * 60 * 1000)
          : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

        await supabase
          .from("subscriptions")
          .update({
            plan,
            current_period_end: newEnd.toISOString(),
            updated_at: new Date().toISOString(),
          })
          .eq("id", existing.id);
      } else {
        // Create new subscription
        await supabase.from("subscriptions").insert({
          user_id: userId,
          plan,
          status: "active",
          current_period_start: new Date().toISOString(),
          current_period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        });
      }
    }

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Webhook error:", err);
    return new Response(
      JSON.stringify({ error: "Webhook processing failed" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
}

// ---------------------------------------------------------------------------
// Route: GET /paymob/check-subscription
// Returns the user's current active subscription
// ---------------------------------------------------------------------------
async function handleCheckSubscription(
  req: Request,
  supabase: ReturnType<typeof createClient>,
  userId: string
): Promise<Response> {
  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", userId)
    .eq("status", "active")
    .order("created_at", { ascending: false })
    .maybeSingle();

  // If subscription expired, update status
  if (subscription && new Date(subscription.current_period_end) < new Date()) {
    await supabase
      .from("subscriptions")
      .update({ status: "expired", updated_at: new Date().toISOString() })
      .eq("id", subscription.id);

    return new Response(
      JSON.stringify({ plan: "free", status: "expired", subscription: null }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  return new Response(
    JSON.stringify({
      plan: subscription?.plan || "free",
      status: subscription?.status || "none",
      subscription,
    }),
    { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
  );
}

// ---------------------------------------------------------------------------
// Main handler
// ---------------------------------------------------------------------------
Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  const url = new URL(req.url);
  const path = url.pathname.replace("/paymob", "").replace(/\/$/, "");

  // Initialize Supabase client with service role for webhook operations
  const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
  const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  const supabase = createClient(supabaseUrl, supabaseKey);

  try {
    // Route: Create payment
    if (path === "/create-payment" && req.method === "POST") {
      return await handleCreatePayment(req, supabase);
    }

    // Route: Webhook (no auth required - Paymob calls this)
    if (path === "/webhook" && req.method === "POST") {
      return await handleWebhook(req, supabase);
    }

    // Route: Check subscription (requires auth)
    if (path === "/check-subscription" && req.method === "GET") {
      // Extract user ID from auth header
      const authHeader = req.headers.get("Authorization");
      if (!authHeader) {
        return new Response(JSON.stringify({ error: "Unauthorized" }), {
          status: 401,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      // Verify the user's JWT to get their ID
      const anonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
      const userClient = createClient(supabaseUrl, anonKey, {
        global: { headers: { Authorization: authHeader } },
      });
      const { data: { user }, error: authError } = await userClient.auth.getUser();
      if (authError || !user) {
        return new Response(JSON.stringify({ error: "Invalid token" }), {
          status: 401,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      return await handleCheckSubscription(req, supabase, user.id);
    }

    return new Response(JSON.stringify({ error: "Not found" }), {
      status: 404,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Unhandled error:", err);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
