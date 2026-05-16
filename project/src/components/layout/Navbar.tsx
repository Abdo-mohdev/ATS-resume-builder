import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText, LogOut, CreditCard } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useSubscription } from '../../contexts/SubscriptionContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, signOut } = useAuth();
  const { plan } = useSubscription();
  const isLanding = useLocation().pathname === '/';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isLanding ? 'bg-transparent' : 'bg-white/80 backdrop-blur-md border-b border-gray-100'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-700 to-secondary-600 flex items-center justify-center">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <span className={`text-xl font-semibold tracking-tight ${isLanding ? 'text-white' : 'text-primary-900'}`}>ResumeForge</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            {user ? (
              <>
                <Link to="/dashboard" className={`text-sm font-medium transition-colors hover:text-secondary-600 ${isLanding ? 'text-white/80' : 'text-primary-600'}`}>Dashboard</Link>
                <Link to="/templates" className={`text-sm font-medium transition-colors hover:text-secondary-600 ${isLanding ? 'text-white/80' : 'text-primary-600'}`}>Templates</Link>
                {plan === 'free' && <Link to="/pricing" className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-secondary-600 ${isLanding ? 'text-accent-300' : 'text-accent-600'}`}><CreditCard className="w-3.5 h-3.5" />Upgrade</Link>}
                <button onClick={signOut} className="flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-error-600 transition-colors"><LogOut className="w-4 h-4" />Sign Out</button>
              </>
            ) : (
              <>
                <Link to="/pricing" className={`text-sm font-medium transition-colors hover:text-secondary-600 ${isLanding ? 'text-white/80' : 'text-primary-600'}`}>Pricing</Link>
                <Link to="/login" className={`text-sm font-medium transition-colors hover:text-secondary-600 ${isLanding ? 'text-white/80' : 'text-primary-600'}`}>Sign In</Link>
                <Link to="/register" className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-primary-700 to-secondary-600 rounded-lg hover:shadow-lift transition-all">Get Started</Link>
              </>
            )}
          </div>
          <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X className={isLanding ? 'text-white' : 'text-primary-900'} /> : <Menu className={isLanding ? 'text-white' : 'text-primary-900'} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden bg-white border-b border-gray-100 overflow-hidden">
            <div className="px-4 py-4 space-y-3">
              {user ? (
                <>
                  <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-primary-600">Dashboard</Link>
                  <Link to="/templates" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-primary-600">Templates</Link>
                  {plan === 'free' && <Link to="/pricing" onClick={() => setMobileOpen(false)} className="flex items-center gap-1 text-sm font-medium text-accent-600"><CreditCard className="w-3.5 h-3.5" />Upgrade</Link>}
                  <button onClick={() => { signOut(); setMobileOpen(false); }} className="flex items-center gap-2 text-sm font-medium text-error-600"><LogOut className="w-4 h-4" />Sign Out</button>
                </>
              ) : (
                <>
                  <Link to="/pricing" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-primary-600">Pricing</Link>
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-primary-600">Sign In</Link>
                  <Link to="/register" onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-white bg-gradient-to-r from-primary-700 to-secondary-600 rounded-lg px-4 py-2 text-center">Get Started</Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
