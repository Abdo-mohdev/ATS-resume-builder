import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Sparkles, Shield, Download, ArrowRight, Zap, Target, LayoutGrid as Layout } from 'lucide-react';
import Button from '../../components/ui/Button';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' as const } }),
};

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div initial="hidden" animate="visible" custom={0} variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sm text-white/80 mb-6">
                <Sparkles className="w-4 h-4 text-accent-400" /> AI-Powered ATS Optimization
              </motion.div>
              <motion.h1 initial="hidden" animate="visible" custom={1} variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Build Resumes That <span className="bg-clip-text text-transparent bg-gradient-to-r from-secondary-300 to-accent-300">Get You Hired</span>
              </motion.h1>
              <motion.p initial="hidden" animate="visible" custom={2} variants={fadeUp} className="mt-6 text-lg text-primary-200 max-w-lg leading-relaxed">
                Create ATS-optimized resumes with real-time scoring, professional templates, and one-click PDF export. Land more interviews, faster.
              </motion.p>
              <motion.div initial="hidden" animate="visible" custom={3} variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
                <Link to="/register"><Button size="lg">Start Building Free<ArrowRight className="w-5 h-5" /></Button></Link>
                <Link to="/templates"><Button variant="secondary" size="lg" className="!text-white !border-white/30 hover:!bg-white/10">View Templates</Button></Link>
              </motion.div>
              <motion.div initial="hidden" animate="visible" custom={4} variants={fadeUp} className="mt-10 flex items-center gap-6 text-sm text-primary-300">
                <div className="flex items-center gap-2"><Shield className="w-4 h-4 text-success-400" />ATS-Safe</div>
                <div className="flex items-center gap-2"><Download className="w-4 h-4 text-secondary-300" />PDF Export</div>
                <div className="flex items-center gap-2"><Zap className="w-4 h-4 text-accent-400" />Real-time Scoring</div>
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.8 }} className="hidden lg:block">
              <div className="relative">
                <div className="bg-white rounded-2xl shadow-elevated p-8 max-w-md mx-auto">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-200 to-secondary-200" />
                      <div><div className="h-4 w-32 bg-primary-100 rounded" /><div className="h-3 w-24 bg-primary-50 rounded mt-2" /></div>
                    </div>
                    <div className="space-y-2"><div className="h-3 w-full bg-gray-50 rounded" /><div className="h-3 w-5/6 bg-gray-50 rounded" /><div className="h-3 w-4/6 bg-gray-50 rounded" /></div>
                    <div className="border-t border-gray-100 pt-4"><div className="h-3 w-20 bg-primary-100 rounded mb-3" /><div className="space-y-2"><div className="h-3 w-full bg-gray-50 rounded" /><div className="h-3 w-3/4 bg-gray-50 rounded" /></div></div>
                    <div className="border-t border-gray-100 pt-4"><div className="h-3 w-16 bg-primary-100 rounded mb-3" /><div className="flex flex-wrap gap-2">{['React', 'TypeScript', 'Node.js', 'Python', 'AWS'].map(s => <span key={s} className="px-2 py-1 text-xs bg-secondary-50 text-secondary-700 rounded-md">{s}</span>)}</div></div>
                  </div>
                </div>
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lift p-3 flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-success-100 flex items-center justify-center"><Target className="w-5 h-5 text-success-600" /></div>
                  <div><div className="text-xs text-primary-500">ATS Score</div><div className="text-lg font-bold text-success-600">92/100</div></div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0} variants={fadeUp} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-900">Everything You Need to Stand Out</h2>
            <p className="mt-4 text-lg text-primary-500 max-w-2xl mx-auto">Professional tools designed to help you create, optimize, and export resumes that pass ATS systems and impress recruiters.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Layout, title: 'Professional Templates', desc: 'Industry-tested designs that look great and pass ATS scanners.', color: 'text-primary-600 bg-primary-50' },
              { icon: Target, title: 'ATS Scoring', desc: 'Real-time analysis of your resume against ATS requirements.', color: 'text-success-600 bg-success-50' },
              { icon: FileText, title: 'Smart Editor', desc: 'Drag-and-drop sections with live preview and instant autosave.', color: 'text-secondary-600 bg-secondary-50' },
              { icon: Download, title: 'PDF Export', desc: 'High-quality, ATS-safe PDFs with perfect formatting every time.', color: 'text-accent-600 bg-accent-50' },
            ].map((f, i) => (
              <motion.div key={f.title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i + 1} variants={fadeUp} className="bg-white rounded-xl p-6 border border-gray-100 shadow-lift hover:shadow-elevated hover:-translate-y-1 transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center mb-4`}><f.icon className="w-6 h-6" /></div>
                <h3 className="text-lg font-semibold text-primary-900 mb-2">{f.title}</h3>
                <p className="text-sm text-primary-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[{ value: '50K+', label: 'Resumes Created' }, { value: '92%', label: 'ATS Pass Rate' }, { value: '8+', label: 'Pro Templates' }, { value: '4.9', label: 'User Rating' }].map(s => (
              <div key={s.label} className="text-center"><div className="text-3xl sm:text-4xl font-bold gradient-text">{s.value}</div><div className="mt-2 text-sm text-primary-500">{s.label}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Ready to Build Your Winning Resume?</h2>
          <p className="mt-4 text-lg text-primary-200">Join thousands of professionals who landed their dream jobs with ResumeForge.</p>
          <div className="mt-8"><Link to="/register"><Button size="lg">Get Started Free<ArrowRight className="w-5 h-5" /></Button></Link></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-950 py-12 border-t border-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-600 to-secondary-500 flex items-center justify-center"><FileText className="w-3.5 h-3.5 text-white" /></div>
              <span className="text-sm font-semibold text-white">ResumeForge</span>
            </div>
            <p className="text-xs text-primary-400">&copy; {new Date().getFullYear()} ResumeForge. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
