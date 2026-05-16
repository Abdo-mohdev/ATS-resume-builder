import type { Plan } from '../types/payment';

// ---------------------------------------------------------------------------
// Plan Definitions
// Single source of truth for pricing and feature limits
// ---------------------------------------------------------------------------

export const plans: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    priceCents: 0,
    currency: 'EGP',
    interval: 'month',
    features: [
      'Up to 2 resumes',
      '3 free templates',
      'Basic ATS score (no details)',
      '1 PDF export per day',
      'No cover letter',
    ],
    highlighted: false,
    resumeLimit: 2,
    premiumTemplates: false,
    atsScore: true,
    pdfExport: true,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 299,
    priceCents: 29900,
    currency: 'EGP',
    interval: 'month',
    features: [
      'Unlimited resumes',
      'All 8 templates including premium',
      'Full ATS report with fix suggestions',
      'Unlimited PDF exports',
      'Cover letter builder',
      'Custom colors & fonts',
      'Priority support',
    ],
    highlighted: true,
    resumeLimit: -1,
    premiumTemplates: true,
    atsScore: true,
    pdfExport: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 799,
    priceCents: 79900,
    currency: 'EGP',
    interval: 'month',
    features: [
      'Everything in Pro',
      'Custom branding & watermark removal',
      'Team management (up to 10)',
      'API access',
      'Dedicated account manager',
      'Bulk PDF export',
    ],
    highlighted: false,
    resumeLimit: -1,
    premiumTemplates: true,
    atsScore: true,
    pdfExport: true,
  },
];

// ---------------------------------------------------------------------------
// Feature Limits by Plan
// Used to enforce free tier restrictions in the UI
// ---------------------------------------------------------------------------

export const planLimits: Record<string, {
  resumeLimit: number;
  pdfExportsPerDay: number;
  premiumTemplates: boolean;
  detailedATSScore: boolean;
  coverLetter: boolean;
  customColors: boolean;
  customBranding: boolean;
}> = {
  free: {
    resumeLimit: 2,
    pdfExportsPerDay: 1,
    premiumTemplates: false,
    detailedATSScore: false,
    coverLetter: false,
    customColors: false,
    customBranding: false,
  },
  pro: {
    resumeLimit: -1,
    pdfExportsPerDay: -1,
    premiumTemplates: true,
    detailedATSScore: true,
    coverLetter: true,
    customColors: true,
    customBranding: false,
  },
  enterprise: {
    resumeLimit: -1,
    pdfExportsPerDay: -1,
    premiumTemplates: true,
    detailedATSScore: true,
    coverLetter: true,
    customColors: true,
    customBranding: true,
  },
};

export function getPlanById(id: string): Plan | undefined {
  return plans.find((p) => p.id === id);
}
