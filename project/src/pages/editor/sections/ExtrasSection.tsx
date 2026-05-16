import { useState, type KeyboardEvent } from 'react';
import { X } from 'lucide-react';
import { useResumeStore } from '../../../stores/resumeStore';

export default function ExtrasSection() {
  const { resumeData, addCertification, removeCertification, addLanguage, removeLanguage } = useResumeStore();
  const [certInput, setCertInput] = useState('');
  const [langInput, setLangInput] = useState('');

  function handleCertKeyDown(e: KeyboardEvent<HTMLInputElement>) { if (e.key === 'Enter' && certInput.trim()) { e.preventDefault(); addCertification(certInput.trim()); setCertInput(''); } }
  function handleLangKeyDown(e: KeyboardEvent<HTMLInputElement>) { if (e.key === 'Enter' && langInput.trim()) { e.preventDefault(); addLanguage(langInput.trim()); setLangInput(''); } }

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-primary-900">Certifications</h2>
        <input type="text" value={certInput} onChange={(e) => setCertInput(e.target.value)} onKeyDown={handleCertKeyDown} placeholder="Type a certification and press Enter..." className="w-full px-4 py-2.5 rounded-lg border border-primary-200 text-sm placeholder:text-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all" />
        <div className="flex flex-wrap gap-2">{resumeData.certifications.map((cert, index) => <span key={index} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium bg-accent-50 text-accent-700 rounded-lg group">{cert}<button onClick={() => removeCertification(index)} className="opacity-0 group-hover:opacity-100 transition-opacity"><X className="w-3.5 h-3.5 text-accent-400 hover:text-error-500" /></button></span>)}</div>
      </div>
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-primary-900">Languages</h2>
        <input type="text" value={langInput} onChange={(e) => setLangInput(e.target.value)} onKeyDown={handleLangKeyDown} placeholder="Type a language and press Enter..." className="w-full px-4 py-2.5 rounded-lg border border-primary-200 text-sm placeholder:text-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all" />
        <div className="flex flex-wrap gap-2">{resumeData.languages.map((lang, index) => <span key={index} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium bg-primary-50 text-primary-700 rounded-lg group">{lang}<button onClick={() => removeLanguage(index)} className="opacity-0 group-hover:opacity-100 transition-opacity"><X className="w-3.5 h-3.5 text-primary-400 hover:text-error-500" /></button></span>)}</div>
      </div>
    </div>
  );
}
