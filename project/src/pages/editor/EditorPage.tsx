import { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, Download, ChevronLeft, User, Briefcase, GraduationCap, Wrench, FolderOpen, Award, Palette, Target, Check, AlertTriangle, Loader2, Lock, FileText, X } from 'lucide-react';
import { useResumeStore } from '../../stores/resumeStore';
import { useSubscription } from '../../contexts/SubscriptionContext';
import { calculateATSScore } from '../../lib/atsEngine';
import { exportToPDF } from '../../lib/pdfExport';
import PersonalSection from './sections/PersonalSection';
import ExperienceSection from './sections/ExperienceSection';
import EducationSection from './sections/EducationSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import ExtrasSection from './sections/ExtrasSection';
import StyleSection from './sections/StyleSection';
import CoverLetterSection from './sections/CoverLetterSection';
import ResumePreview from './ResumePreview';

const sections = [
  { id: 'personal', label: 'Personal', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Wrench },
  { id: 'projects', label: 'Projects', icon: FolderOpen },
  { id: 'extras', label: 'Extras', icon: Award },
  { id: 'cover-letter', label: 'Cover Letter', icon: FileText, proOnly: true },
  { id: 'style', label: 'Style', icon: Palette },
];

export default function EditorPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { resumeData, title, dirty, saving, activeSection, loadResume, setTitle, setActiveSection, save } = useResumeStore();
  const { detailedATSScore, canExportPDF, pdfExportsPerDay, coverLetter } = useSubscription();
  const [exporting, setExporting] = useState(false);
  const [atsPanelOpen, setAtsPanelOpen] = useState(false);
  const [exportsToday, setExportsToday] = useState(0);

  useEffect(() => {
    if (id) loadResume(id);
    // Track daily PDF exports in localStorage
    const today = new Date().toDateString();
    const stored = localStorage.getItem('pdfExports');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        if (data.date === today) setExportsToday(data.count);
      } catch { /* ignore */ }
    }
  }, [id]);

  const atsReport = useMemo(() => calculateATSScore(resumeData), [resumeData]);

  async function handleExport() {
    if (!canExportPDF(exportsToday)) return;
    setExporting(true);
    try {
      await exportToPDF();
      const today = new Date().toDateString();
      const newCount = exportsToday + 1;
      setExportsToday(newCount);
      localStorage.setItem('pdfExports', JSON.stringify({ date: today, count: newCount }));
    } finally { setExporting(false); }
  }

  function handleSectionClick(sectionId: string, proOnly?: boolean) {
    if (proOnly && !coverLetter) { navigate('/pricing'); return; }
    setActiveSection(sectionId);
  }

  const pdfLimitReached = !canExportPDF(exportsToday);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between gap-4 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/dashboard')} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"><ChevronLeft className="w-5 h-5 text-primary-500" /></button>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="text-lg font-semibold text-primary-900 bg-transparent border-none focus:outline-none focus:ring-0 max-w-xs" />
          <div className="flex items-center gap-1.5 text-xs">
            {saving ? <><Loader2 className="w-3 h-3 animate-spin text-primary-400" /><span className="text-primary-400">Saving...</span></> : dirty ? <><AlertTriangle className="w-3 h-3 text-warning-500" /><span className="text-warning-600">Unsaved</span></> : <><Check className="w-3 h-3 text-success-500" /><span className="text-success-600">Saved</span></>}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setAtsPanelOpen(!atsPanelOpen)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${atsReport.overallScore >= 80 ? 'bg-success-50 text-success-700 hover:bg-success-100' : atsReport.overallScore >= 50 ? 'bg-warning-50 text-warning-700 hover:bg-warning-100' : 'bg-error-50 text-error-700 hover:bg-error-100'}`}>
            <Target className="w-4 h-4" />ATS {atsReport.overallScore}
          </button>
          <button onClick={() => save()} disabled={!dirty} className="p-2 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-40" title="Save"><Save className="w-5 h-5 text-primary-600" /></button>
          <button onClick={handleExport} disabled={exporting || pdfLimitReached} className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all disabled:opacity-50 ${pdfLimitReached ? 'bg-gray-200 text-primary-400 cursor-not-allowed' : 'text-white bg-gradient-to-r from-primary-700 to-secondary-600 hover:shadow-lift'}`}>
            {exporting ? <Loader2 className="w-4 h-4 animate-spin" /> : pdfLimitReached ? <Lock className="w-4 h-4" /> : <Download className="w-4 h-4" />}
            {pdfLimitReached ? `Limit: ${pdfExportsPerDay}/day` : 'Export PDF'}
          </button>
          {pdfLimitReached && (
            <button onClick={() => navigate('/pricing')} className="text-xs font-medium text-accent-600 hover:text-accent-700 whitespace-nowrap">Upgrade</button>
          )}
        </div>
      </div>

      {/* ATS Detail Panel (Pro feature) */}
      {atsPanelOpen && (
        <div className="bg-white border-b border-gray-200 px-4 py-4 z-20">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-primary-900">ATS Score Breakdown</h3>
              <button onClick={() => setAtsPanelOpen(false)} className="p-1 rounded hover:bg-gray-100"><X className="w-4 h-4 text-primary-400" /></button>
            </div>
            {detailedATSScore ? (
              <div className="space-y-3">
                {atsReport.checks.map((check) => (
                  <div key={check.id} className="flex items-start gap-3">
                    <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${check.passed ? 'bg-success-100' : 'bg-error-100'}`}>
                      {check.passed ? <Check className="w-3 h-3 text-success-600" /> : <AlertTriangle className="w-3 h-3 text-error-600" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-primary-800">{check.label}</span>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${check.score >= 80 ? 'bg-success-50 text-success-700' : check.score >= 50 ? 'bg-warning-50 text-warning-700' : 'bg-error-50 text-error-700'}`}>{check.score}%</span>
                      </div>
                      <p className="text-xs text-primary-500 mt-0.5">{check.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6">
                <Lock className="w-8 h-8 text-primary-300 mx-auto mb-3" />
                <p className="text-sm font-medium text-primary-700">Detailed ATS report is a Pro feature</p>
                <p className="text-xs text-primary-400 mt-1">Upgrade to see exactly what to fix and how</p>
                <button onClick={() => navigate('/pricing')} className="mt-3 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-primary-700 to-secondary-600 rounded-lg hover:shadow-lift transition-all">Upgrade to Pro</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Split Panel */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Editor */}
        <div className="w-full lg:w-[480px] xl:w-[520px] bg-white border-r border-gray-200 flex flex-col overflow-hidden">
          <div className="flex overflow-x-auto scrollbar-hide border-b border-gray-100 px-2">
            {sections.map((section) => (
              <button key={section.id} onClick={() => handleSectionClick(section.id, section.proOnly)} className={`relative flex items-center gap-1.5 px-3 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${activeSection === section.id ? 'border-secondary-500 text-secondary-700' : 'border-transparent text-primary-400 hover:text-primary-600'} ${section.proOnly && !coverLetter ? 'opacity-60' : ''}`}>
                <section.icon className="w-4 h-4" />{section.label}
                {section.proOnly && !coverLetter && <Lock className="w-3 h-3 text-accent-500" />}
              </button>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto p-6">
            {activeSection === 'personal' && <PersonalSection />}
            {activeSection === 'experience' && <ExperienceSection />}
            {activeSection === 'education' && <EducationSection />}
            {activeSection === 'skills' && <SkillsSection />}
            {activeSection === 'projects' && <ProjectsSection />}
            {activeSection === 'extras' && <ExtrasSection />}
            {activeSection === 'cover-letter' && (coverLetter ? <CoverLetterSection /> : <ProGate feature="Cover Letter" />)}
            {activeSection === 'style' && <StyleSection />}
          </div>
        </div>
        {/* Right: Preview */}
        <div className="hidden lg:flex flex-1 bg-gray-100 overflow-y-auto p-8">
          <div className="mx-auto w-full max-w-[800px]"><ResumePreview data={resumeData} /></div>
        </div>
      </div>
    </div>
  );
}

// Gate component shown when a Pro feature is accessed without a Pro plan
function ProGate({ feature }: { feature: string }) {
  const navigate = useNavigate();
  return (
    <div className="text-center py-12">
      <Lock className="w-10 h-10 text-primary-300 mx-auto mb-4" />
      <h3 className="text-lg font-semibold text-primary-800">{feature} is a Pro feature</h3>
      <p className="text-sm text-primary-400 mt-2">Upgrade your plan to unlock this feature</p>
      <button onClick={() => navigate('/pricing')} className="mt-6 px-6 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-primary-700 to-secondary-600 rounded-lg hover:shadow-lift transition-all">Upgrade to Pro</button>
    </div>
  );
}
