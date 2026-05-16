import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useResumeStore } from '../../../stores/resumeStore';
import { useSubscription } from '../../../contexts/SubscriptionContext';

const fontOptions = [
  { value: 'Inter', label: 'Inter (Modern)' }, { value: 'Merriweather', label: 'Merriweather (Classic)' },
  { value: 'Arial', label: 'Arial (Clean)' }, { value: 'Georgia', label: 'Georgia (Traditional)' },
  { value: 'Calibri', label: 'Calibri (Professional)' },
];

const colorPresets = [
  { value: '#1a1a2e', label: 'Navy' }, { value: '#0f4c75', label: 'Ocean' },
  { value: '#2d6a4f', label: 'Forest' }, { value: '#6b4226', label: 'Espresso' },
  { value: '#4a1942', label: 'Plum' }, { value: '#1b1b1b', label: 'Charcoal' },
  { value: '#8b0000', label: 'Burgundy' }, { value: '#2c3e50', label: 'Slate' },
];

export default function StyleSection() {
  const { resumeData, updateField } = useResumeStore();
  const { customColors } = useSubscription();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-primary-900">Resume Style</h2>
      <p className="text-sm text-primary-400">Customize the appearance. Stick with ATS-safe options for maximum compatibility.</p>
      <div className="space-y-2">
        <label className="block text-sm font-medium text-primary-700">Font Family</label>
        <select value={resumeData.fontFamily} onChange={(e) => updateField('fontFamily', e.target.value)} className="w-full px-4 py-2.5 rounded-lg border border-primary-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all">
          {fontOptions.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
        </select>
      </div>
      <div className="space-y-2">
        <label className="block text-sm font-medium text-primary-700">Font Size: {resumeData.fontSize}pt</label>
        <input type="range" min="10" max="16" value={resumeData.fontSize} onChange={(e) => updateField('fontSize', parseInt(e.target.value))} className="w-full accent-secondary-600" />
        <div className="flex justify-between text-xs text-primary-400"><span>10pt</span><span>16pt</span></div>
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-primary-700">Primary Color</label>
          {!customColors && (
            <button onClick={() => navigate('/pricing')} className="flex items-center gap-1 text-xs font-medium text-accent-600 hover:text-accent-700">
              <Lock className="w-3 h-3" />Pro
            </button>
          )}
        </div>
        {customColors ? (
          <>
            <div className="flex flex-wrap gap-2">
              {colorPresets.map((p) => <button key={p.value} onClick={() => updateField('primaryColor', p.value)} className={`w-8 h-8 rounded-full border-2 transition-all ${resumeData.primaryColor === p.value ? 'border-secondary-500 scale-110' : 'border-transparent hover:border-primary-200'}`} style={{ backgroundColor: p.value }} title={p.label} />)}
            </div>
            <div className="flex items-center gap-2 mt-2">
              <input type="color" value={resumeData.primaryColor} onChange={(e) => updateField('primaryColor', e.target.value)} className="w-8 h-8 rounded cursor-pointer" />
              <span className="text-xs text-primary-400">Custom: {resumeData.primaryColor}</span>
            </div>
          </>
        ) : (
          <div className="p-4 rounded-xl border-2 border-dashed border-primary-200 bg-primary-50/50 text-center">
            <Lock className="w-5 h-5 text-primary-300 mx-auto mb-2" />
            <p className="text-sm text-primary-500">Custom colors are a Pro feature</p>
            <button onClick={() => navigate('/pricing')} className="mt-2 text-xs font-medium text-accent-600 hover:text-accent-700">Upgrade to unlock</button>
          </div>
        )}
      </div>
      <div className="space-y-2">
        <label className="block text-sm font-medium text-primary-700">Layout</label>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => updateField('layout', 'single')} className={`p-4 rounded-xl border-2 text-sm font-medium transition-all ${resumeData.layout === 'single' ? 'border-secondary-500 bg-secondary-50 text-secondary-700' : 'border-primary-100 text-primary-500 hover:border-primary-200'}`}>
            <div className="w-8 h-10 mx-auto mb-2 border-2 border-current rounded" />Single Column
          </button>
          <button onClick={() => updateField('layout', 'two-column')} className={`p-4 rounded-xl border-2 text-sm font-medium transition-all ${resumeData.layout === 'two-column' ? 'border-secondary-500 bg-secondary-50 text-secondary-700' : 'border-primary-100 text-primary-500 hover:border-primary-200'}`}>
            <div className="w-8 h-10 mx-auto mb-2 border-2 border-current rounded flex"><div className="w-1/3 border-r border-current" /><div className="w-2/3" /></div>Two Column
          </button>
        </div>
      </div>
    </div>
  );
}
