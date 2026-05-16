import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Zap, ArrowRight } from 'lucide-react';
import { plans } from '../../data/plans';
import { useAuth } from '../../contexts/AuthContext';
import { useSubscription } from '../../contexts/SubscriptionContext';
import { createPayment, redirectToPayment } from '../../lib/paymob';
import type { PlanId } from '../../types/payment';
import Button from '../../components/ui/Button';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function PricingPage() {
  const { user } = useAuth();
  const { plan: currentPlan, loading: subLoading } = useSubscription();
  const navigate = useNavigate();
  const [loadingPlan, setLoadingPlan] = useState<PlanId | null>(null);

  async function handleSelectPlan(planId: PlanId) {
    if (planId === 'free') { navigate('/register'); return; }
    if (!user) { navigate('/login'); return; }
    if (currentPlan === planId) return;

    setLoadingPlan(planId);
    try {
      const result = await createPayment(planId, {
        first_name: user.user_metadata?.full_name?.split(' ')[0] || 'User',
        last_name: user.user_metadata?.full_name?.split(' ').slice(1).join(' ') || 'Name',
        email: user.email || '',
        phone: user.user_metadata?.phone || '01000000000',
        city: 'Cairo',
        country: 'EG',
        state: 'Cairo',
      });
      redirectToPayment(result.iframe_url);
    } catch (err) {
      console.error('Payment failed:', err);
      setLoadingPlan(null);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial="hidden" animate="visible" custom={0} variants={fadeUp} className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl font-bold text-primary-900">Simple, Transparent Pricing</h1>
          <p className="mt-4 text-lg text-primary-500 max-w-2xl mx-auto">Choose the plan that fits your career goals. All prices in Egyptian Pounds. Pay securely with Paymob.</p>
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary-50 text-secondary-700 text-sm font-medium">
            <Zap className="w-4 h-4" /> Supports card, mobile wallet, and installment payments
          </div>
        </motion.div>

        {/* Plan Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => {
            const isCurrent = currentPlan === plan.id;
            const isLoading = loadingPlan === plan.id;

            return (
              <motion.div
                key={plan.id}
                initial="hidden"
                animate="visible"
                custom={i + 1}
                variants={fadeUp}
                className={`relative rounded-2xl p-8 flex flex-col ${
                  plan.highlighted
                    ? 'bg-white border-2 border-secondary-500 shadow-elevated scale-[1.02]'
                    : 'bg-white border border-gray-200 shadow-lift'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary-700 to-secondary-600 text-white text-xs font-semibold rounded-full">
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <h2 className="text-xl font-bold text-primary-900">{plan.name}</h2>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-primary-900">{plan.price}</span>
                    <span className="text-sm text-primary-400">{plan.currency}/{plan.interval}</span>
                  </div>
                  {plan.price === 0 && <p className="text-sm text-primary-400 mt-1">Free forever</p>}
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-primary-600">
                      <Check className="w-4 h-4 text-secondary-500 mt-0.5 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan.highlighted ? 'primary' : 'secondary'}
                  size="lg"
                  className="w-full"
                  loading={isLoading}
                  disabled={isCurrent || subLoading}
                  onClick={() => handleSelectPlan(plan.id)}
                >
                  {isCurrent ? 'Current Plan' : plan.price === 0 ? 'Get Started Free' : `Subscribe for ${plan.price} EGP`}
                  {!isCurrent && !isLoading && <ArrowRight className="w-4 h-4" />}
                </Button>

                {plan.id !== 'free' && (
                  <p className="text-xs text-primary-300 text-center mt-3">Secure payment via Paymob</p>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* FAQ */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={4} variants={fadeUp} className="mt-20 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-primary-900 text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: 'What payment methods does Paymob support?', a: 'Paymob accepts all major credit/debit cards (Visa, Mastercard), mobile wallets (Vodafone Cash, Etisalat Cash, Orange Cash, We Pay), and installment plans from ValU and Souhela.' },
              { q: 'Can I cancel my subscription anytime?', a: 'Yes, you can cancel anytime from your dashboard. You will keep access until the end of your current billing period.' },
              { q: 'Is my payment information secure?', a: 'Absolutely. Paymob is PCI-DSS certified and all payment data is processed on their secure servers. We never store your card details.' },
              { q: 'What happens if my payment fails?', a: 'If a payment fails, your account stays on the free plan. You can retry the payment at any time from the pricing page.' },
            ].map((faq) => (
              <div key={faq.q} className="bg-white rounded-xl p-5 border border-gray-100 shadow-lift">
                <h3 className="font-semibold text-primary-900 text-sm">{faq.q}</h3>
                <p className="text-sm text-primary-500 mt-2 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
