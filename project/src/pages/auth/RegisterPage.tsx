import { useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Mail, Lock, ArrowRight, User } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

export default function RegisterPage() {
  const { user, signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault(); setError('');
    if (password !== confirmPassword) { setError('Passwords do not match'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    const { error: authError } = await signUp(email, password);
    if (authError) { setError(authError); setLoading(false); }
  }

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex flex-1 items-center justify-center bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 p-12">
        <div className="max-w-md text-center">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-white/10 flex items-center justify-center mb-6"><FileText className="w-10 h-10 text-accent-300" /></div>
          <h2 className="text-2xl font-bold text-white">Start your journey</h2>
          <p className="mt-3 text-primary-300">Create professional, ATS-optimized resumes in minutes.</p>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-700 to-secondary-600 flex items-center justify-center"><FileText className="w-4 h-4 text-white" /></div>
            <span className="text-xl font-semibold text-primary-900">ResumeForge</span>
          </Link>
          <h1 className="text-2xl font-bold text-primary-900">Create your account</h1>
          <p className="mt-2 text-sm text-primary-500">Start building your professional resume today</p>
          {error && <div className="mt-4 p-3 rounded-lg bg-error-50 border border-error-200 text-sm text-error-700">{error}</div>}
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="relative"><Mail className="absolute left-3 top-9 w-4 h-4 text-primary-300" /><Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required className="pl-10" /></div>
            <div className="relative"><Lock className="absolute left-3 top-9 w-4 h-4 text-primary-300" /><Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min. 6 characters" required className="pl-10" /></div>
            <div className="relative"><User className="absolute left-3 top-9 w-4 h-4 text-primary-300" /><Input label="Confirm Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter your password" required className="pl-10" /></div>
            <Button type="submit" loading={loading} className="w-full">Create Account<ArrowRight className="w-4 h-4" /></Button>
          </form>
          <p className="mt-6 text-center text-sm text-primary-500">Already have an account? <Link to="/login" className="font-medium text-secondary-600 hover:text-secondary-700">Sign in</Link></p>
        </motion.div>
      </div>
    </div>
  );
}
