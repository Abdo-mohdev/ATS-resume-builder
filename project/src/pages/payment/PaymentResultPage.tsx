import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, ArrowRight, Loader2 } from 'lucide-react';
import { useSubscription } from '../../contexts/SubscriptionContext';
import Button from '../../components/ui/Button';

export function PaymentSuccessPage() {
  const navigate = useNavigate();
  const { refresh, plan } = useSubscription();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Refresh subscription status to pick up the new plan
    refresh().finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md w-full text-center">
        {loading ? (
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-12 h-12 animate-spin text-primary-400" />
            <p className="text-primary-500">Verifying your payment...</p>
          </div>
        ) : (
          <>
            <div className="w-20 h-20 mx-auto rounded-full bg-success-50 flex items-center justify-center mb-6">
              <CheckCircle className="w-10 h-10 text-success-500" />
            </div>
            <h1 className="text-2xl font-bold text-primary-900">Payment Successful</h1>
            <p className="mt-3 text-primary-500">Your {plan === 'enterprise' ? 'Enterprise' : 'Pro'} plan is now active. Enjoy unlimited access to all features.</p>
            <div className="mt-8 space-y-3">
              <Button onClick={() => navigate('/dashboard')} className="w-full">Go to Dashboard<ArrowRight className="w-4 h-4" /></Button>
              <Button variant="ghost" onClick={() => navigate('/pricing')} className="w-full">View Plan Details</Button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}

export function PaymentCancelPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md w-full text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-warning-50 flex items-center justify-center mb-6">
          <XCircle className="w-10 h-10 text-warning-500" />
        </div>
        <h1 className="text-2xl font-bold text-primary-900">Payment Cancelled</h1>
        <p className="mt-3 text-primary-500">Your payment was not completed. You can try again anytime.</p>
        <div className="mt-8 space-y-3">
          <Button onClick={() => navigate('/pricing')} className="w-full">Try Again</Button>
          <Button variant="ghost" onClick={() => navigate('/dashboard')} className="w-full">Back to Dashboard</Button>
        </div>
      </motion.div>
    </div>
  );
}
