// ---------------------------------------------------------------------------
// Paymob Payment Service
// Handles all communication with the Paymob edge function
// ---------------------------------------------------------------------------

import { supabase } from './supabase';
import type { CreatePaymentResponse, SubscriptionCheckResponse, PlanId } from '../types/payment';

const FUNCTION_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/paymob`;

// ---------------------------------------------------------------------------
// Create a payment session
// Calls the edge function to register a Paymob order and get iframe URL
// ---------------------------------------------------------------------------

export async function createPayment(
  plan: PlanId,
  billingData?: {
    first_name?: string;
    last_name?: string;
    email?: string;
    phone?: string;
    city?: string;
    country?: string;
    state?: string;
  }
): Promise<CreatePaymentResponse> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) throw new Error('Not authenticated');

  const response = await fetch(`${FUNCTION_URL}/create-payment`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${session.access_token}`,
    },
    body: JSON.stringify({
      plan,
      user_id: session.user.id,
      billing_data: billingData || {},
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Payment creation failed');
  }

  return response.json();
}

// ---------------------------------------------------------------------------
// Check current subscription status
// Returns the user's active plan or 'free' if none
// ---------------------------------------------------------------------------

export async function checkSubscription(): Promise<SubscriptionCheckResponse> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return { plan: 'free', status: 'none', subscription: null };

  const response = await fetch(`${FUNCTION_URL}/check-subscription`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${session.access_token}`,
    },
  });

  if (!response.ok) return { plan: 'free', status: 'none', subscription: null };

  return response.json();
}

// ---------------------------------------------------------------------------
// Redirect to Paymob payment iframe
// Opens the Paymob hosted payment page in the current window
// ---------------------------------------------------------------------------

export function redirectToPayment(iframeUrl: string): void {
  window.location.href = iframeUrl;
}
