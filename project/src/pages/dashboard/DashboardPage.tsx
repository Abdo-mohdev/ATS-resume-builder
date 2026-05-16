import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Search, FileText, Clock, Trash2, Copy, MoreVertical, TrendingUp, Lock } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { useSubscription } from '../../contexts/SubscriptionContext';
import { createDefaultResume } from '../../data/defaultResume';
import type { Resume } from '../../types';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const gridVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

export default function DashboardPage() {
  const { user } = useAuth();
  const { plan, canCreateResume, resumeLimit } = useSubscription();
  const navigate = useNavigate();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState<string | null>(null);

  useEffect(() => { if (user) fetchResumes(); }, [user]);

  async function fetchResumes() {
    const { data, error } = await supabase.from('resumes').select('*').eq('user_id', user!.id).order('updated_at', { ascending: false });
    if (!error && data) setResumes(data as Resume[]);
    setLoading(false);
  }

  async function createResume() {
    if (!canCreateResume(resumes.length)) { navigate('/pricing'); return; }
    const defaultData = createDefaultResume();
    const { data, error } = await supabase.from('resumes').insert({ user_id: user!.id, title: 'Untitled Resume', slug: `resume-${Date.now()}`, data: defaultData, ats_score: 0 }).select().single();
    if (!error && data) navigate(`/editor/${data.id}`);
  }

  async function deleteResume(id: string) {
    await supabase.from('resumes').delete().eq('id', id);
    setResumes((prev) => prev.filter((r) => r.id !== id));
    setMenuOpen(null);
  }

  async function duplicateResume(resume: Resume) {
    const { data, error } = await supabase.from('resumes').insert({ user_id: user!.id, title: `${resume.title} (Copy)`, slug: `resume-${Date.now()}`, data: resume.data, ats_score: resume.ats_score }).select().single();
    if (!error && data) setResumes((prev) => [data as Resume, ...prev]);
    setMenuOpen(null);
  }

  const filtered = resumes.filter((r) => r.title.toLowerCase().includes(search.toLowerCase()));

  function timeAgo(dateStr: string): string {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now'; if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60); if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div><h1 className="text-2xl font-bold text-primary-900">My Resumes</h1><p className="text-sm text-primary-500 mt-1">{resumes.length} resume{resumes.length !== 1 ? 's' : ''}{resumeLimit > 0 && <span className="text-primary-300"> / {resumeLimit} on free plan</span>}</p></div>
          <Button onClick={createResume} disabled={!canCreateResume(resumes.length)}>
            <Plus className="w-4 h-4" />New Resume
            {!canCreateResume(resumes.length) && <Lock className="w-3.5 h-3.5" />}
          </Button>
        </div>
        <div className="relative mb-8 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-300" />
          <input type="text" placeholder="Search resumes..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-primary-200 text-sm placeholder:text-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all" />
        </div>
        {plan === 'free' && !canCreateResume(resumes.length) && (
          <div className="mb-8 p-4 rounded-xl bg-gradient-to-r from-primary-700 to-secondary-600 text-white flex items-center justify-between gap-4">
            <div><p className="font-semibold text-sm">You've reached the free plan limit</p><p className="text-xs text-white/70 mt-0.5">Upgrade to Pro for unlimited resumes and premium templates</p></div>
            <Link to="/pricing" className="shrink-0 px-4 py-2 text-sm font-medium bg-white text-primary-700 rounded-lg hover:bg-white/90 transition-colors">Upgrade</Link>
          </div>
        )}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{[1, 2, 3].map((i) => <div key={i} className="h-56 skeleton rounded-xl" />)}</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-primary-50 flex items-center justify-center mb-4"><FileText className="w-8 h-8 text-primary-300" /></div>
            <h3 className="text-lg font-semibold text-primary-700">{search ? 'No resumes found' : 'No resumes yet'}</h3>
            <p className="text-sm text-primary-400 mt-1">{search ? 'Try a different search term' : 'Create your first resume to get started'}</p>
            {!search && <Button onClick={createResume} className="mt-6"><Plus className="w-4 h-4" />Create Resume</Button>}
          </div>
        ) : (
          <motion.div variants={gridVariants} initial="hidden" animate="visible" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((resume) => (
              <motion.div key={resume.id} variants={itemVariants}>
                <Card variant="interactive" className="group relative">
                  <Link to={`/editor/${resume.id}`} className="block p-6">
                    <div className="h-32 rounded-lg bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center mb-4"><FileText className="w-10 h-10 text-primary-200" /></div>
                    <h3 className="font-semibold text-primary-900 truncate">{resume.title}</h3>
                    <div className="flex items-center gap-3 mt-2 text-xs text-primary-400">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{timeAgo(resume.updated_at)}</span>
                      {resume.ats_score > 0 && <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full ${resume.ats_score >= 80 ? 'bg-success-50 text-success-700' : resume.ats_score >= 50 ? 'bg-warning-50 text-warning-700' : 'bg-error-50 text-error-700'}`}><TrendingUp className="w-3 h-3" />ATS {resume.ats_score}</span>}
                    </div>
                  </Link>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={(e) => { e.stopPropagation(); setMenuOpen(menuOpen === resume.id ? null : resume.id); }} className="p-1.5 rounded-lg bg-white shadow-lift hover:bg-gray-50"><MoreVertical className="w-4 h-4 text-primary-500" /></button>
                    {menuOpen === resume.id && (
                      <div className="absolute right-0 mt-1 w-36 bg-white rounded-lg shadow-elevated border border-gray-100 py-1 z-10">
                        <button onClick={(e) => { e.stopPropagation(); duplicateResume(resume); }} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-primary-600 hover:bg-primary-50"><Copy className="w-3.5 h-3.5" />Duplicate</button>
                        <button onClick={(e) => { e.stopPropagation(); deleteResume(resume.id); }} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-error-600 hover:bg-error-50"><Trash2 className="w-3.5 h-3.5" />Delete</button>
                      </div>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
