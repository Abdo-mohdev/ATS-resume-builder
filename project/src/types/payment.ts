// ---------------------------------------------------------------------------
// Payment & Subscription Types
// All types related to Paymob payments, plans, and subscriptions
// ---------------------------------------------------------------------------

export type PlanId = 'free' | 'pro' | 'enterprise';
export type SubscriptionStatus = 'active' | 'cancelled' | 'expired' | 'past_due' | 'none';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';

export interface Plan {
  id: PlanId;
  name: string;
  price: number;       // Display price in EGP
  priceCents: number;  // Price in piasters for Paymob API
  currency: string;
  interval: string;    // e.g. "month"
  features: string[];
  highlighted: boolean;
  resumeLimit: number;  // -1 = unlimited
  premiumTemplates: boolean;
  atsScore: boolean;
  pdfExport: boolean;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan: PlanId;
  status: SubscriptionStatus;
  current_period_start: string;
  current_period_end: string;
  paymob_subscription_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: string;
  user_id: string;
  subscription_id: string | null;
  amount_cents: number;
  currency: string;
  status: PaymentStatus;
  paymob_order_id: string | null;
  paymob_transaction_id: string | null;
  payment_method: string | null;
  plan: PlanId;
  created_at: string;
  updated_at: string;
}

export interface CreatePaymentResponse {
  payment_key: string;
  iframe_url: string;
  order_id: string;
  amount_cents: number;
  currency: string;
}

export interface SubscriptionCheckResponse {
  plan: PlanId;
  status: SubscriptionStatus;
  subscription: Subscription | null;
}
