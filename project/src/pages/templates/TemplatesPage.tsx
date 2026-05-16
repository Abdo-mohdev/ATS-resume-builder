import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Sparkles, Crown, Lock } from 'lucide-react';
import { templates } from '../../data/templates';
import { createDefaultResume } from '../../data/defaultResume';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import { useSubscription } from '../../contexts/SubscriptionContext';
import type { TemplateCategory } from '../../types';
import Card from '../../components/ui/Card';

const categories: { value: TemplateCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All' }, { value: 'professional', label: 'Professional' },
  { value: 'modern', label: 'Modern' }, { value: 'creative', label: 'Creative' },
  { value: 'minimal', label: 'Minimal' }, { value: 'executive', label: 'Executive' },
];

const gridVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

export default function TemplatesPage() {
  const { user } = useAuth();
  const { premiumTemplates } = useSubscription();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<TemplateCategory | 'all'>('all');

  const filtered = templates.filter((t) => {
    const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'all' || t.category === category;
    return matchesSearch && matchesCategory;
  });

  async function selectTemplate(templateId: string, isPremium: boolean) {
    if (!user) { navigate('/login'); return; }
    if (isPremium && !premiumTemplates) { navigate('/pricing'); return; }
    const defaultData = createDefaultResume();
    defaultData.templateId = templateId;
    const { data, error } = await supabase.from('resumes').insert({ user_id: user.id, title: 'Untitled Resume', slug: `resume-${Date.now()}`, data: defaultData, ats_score: 0 }).select().single();
    if (!error && data) navigate(`/editor/${data.id}`);
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8"><h1 className="text-2xl font-bold text-primary-900">Template Gallery</h1><p className="text-sm text-primary-500 mt-1">Choose a template to start building your resume</p></div>
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-300" />
            <input type="text" placeholder="Search templates..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-primary-200 text-sm placeholder:text-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all" />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button key={cat.value} onClick={() => setCategory(cat.value)} className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-all ${category === cat.value ? 'bg-primary-900 text-white' : 'bg-white text-primary-600 border border-primary-200 hover:bg-primary-50'}`}>{cat.label}</button>
            ))}
          </div>
        </div>
        {filtered.length === 0 ? (
          <div className="text-center py-20"><p className="text-primary-400">No templates match your search</p></div>
        ) : (
          <motion.div variants={gridVariants} initial="hidden" animate="visible" className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((template) => {
              const locked = template.premium && !premiumTemplates;
              return (
                <motion.div key={template.id} variants={itemVariants}>
                  <Card variant="interactive" onClick={() => selectTemplate(template.id, template.premium)} className={`overflow-hidden relative ${locked ? 'opacity-90' : ''}`}>
                    <div className="relative h-44 bg-gradient-to-br from-primary-100 to-secondary-50 overflow-hidden">
                      <img src={template.thumbnail} alt={template.name} className="w-full h-full object-cover" loading="lazy" />
                      {locked && <div className="absolute inset-0 bg-primary-900/40 backdrop-blur-[2px] flex items-center justify-center"><div className="flex items-center gap-2 px-4 py-2 bg-white/90 rounded-lg shadow-lift"><Lock className="w-4 h-4 text-primary-600" /><span className="text-sm font-medium text-primary-700">Pro Only</span></div></div>}
                      <div className="absolute top-3 left-3 flex gap-2">
                        {template.trending && <span className="flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-accent-400 text-white rounded-full"><Sparkles className="w-3 h-3" />Trending</span>}
                        {template.premium && <span className="flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-primary-900 text-accent-300 rounded-full"><Crown className="w-3 h-3" />Premium</span>}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-primary-900">{template.name}</h3>
                      <p className="text-xs text-primary-400 mt-1 line-clamp-2">{template.description}</p>
                      <span className="inline-block mt-2 px-2 py-0.5 text-xs font-medium bg-primary-50 text-primary-600 rounded capitalize">{template.category}</span>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </div>
  );
}
