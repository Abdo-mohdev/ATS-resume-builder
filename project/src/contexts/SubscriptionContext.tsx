// ---------------------------------------------------------------------------
// Subscription Context
// Provides the user's current plan and feature limits throughout the app
// Checks subscription on auth state change and caches the result
// ---------------------------------------------------------------------------

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { checkSubscription } from '../lib/paymob';
import { planLimits } from '../data/plans';
import type { PlanId, Subscription, SubscriptionStatus } from '../types/payment';

interface SubscriptionContextType {
  plan: PlanId;
  status: SubscriptionStatus;
  subscription: Subscription | null;
  loading: boolean;
  resumeLimit: number;
  premiumTemplates: boolean;
  pdfExportsPerDay: number;
  detailedATSScore: boolean;
  coverLetter: boolean;
  customColors: boolean;
  customBranding: boolean;
  canCreateResume: (currentCount: number) => boolean;
  canUsePremiumTemplate: () => boolean;
  canExportPDF: (exportsToday: number) => boolean;
  refresh: () => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

interface SubscriptionProviderProps { children: ReactNode; }

export function SubscriptionProvider({ children }: SubscriptionProviderProps) {
  const { user } = useAuth();
  const [plan, setPlan] = useState<PlanId>('free');
  const [status, setStatus] = useState<SubscriptionStatus>('none');
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    if (!user) { setPlan('free'); setStatus('none'); setSubscription(null); setLoading(false); return; }
    setLoading(true);
    try {
      const result = await checkSubscription();
      setPlan(result.plan);
      setStatus(result.status);
      setSubscription(result.subscription);
    } catch {
      setPlan('free'); setStatus('none'); setSubscription(null);
    }
    setLoading(false);
  }

  useEffect(() => { refresh(); }, [user]);

  const limits = planLimits[plan] || planLimits.free;

  function canCreateResume(currentCount: number): boolean {
    if (limits.resumeLimit === -1) return true;
    return currentCount < limits.resumeLimit;
  }

  function canUsePremiumTemplate(): boolean {
    return limits.premiumTemplates;
  }

  function canExportPDF(exportsToday: number): boolean {
    if (limits.pdfExportsPerDay === -1) return true;
    return exportsToday < limits.pdfExportsPerDay;
  }

  return (
    <SubscriptionContext.Provider value={{
      plan, status, subscription, loading,
      resumeLimit: limits.resumeLimit,
      premiumTemplates: limits.premiumTemplates,
      pdfExportsPerDay: limits.pdfExportsPerDay,
      detailedATSScore: limits.detailedATSScore,
      coverLetter: limits.coverLetter,
      customColors: limits.customColors,
      customBranding: limits.customBranding,
      canCreateResume, canUsePremiumTemplate, canExportPDF, refresh,
    }}>
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription(): SubscriptionContextType {
  const ctx = useContext(SubscriptionContext);
  if (ctx === undefined) throw new Error('useSubscription must be used within a SubscriptionProvider');
  return ctx;
}
