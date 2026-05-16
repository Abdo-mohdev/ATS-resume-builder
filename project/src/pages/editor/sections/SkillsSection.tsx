import { useState, type KeyboardEvent } from 'react';
import { X } from 'lucide-react';
import { useResumeStore } from '../../../stores/resumeStore';

export default function SkillsSection() {
  const { resumeData, addSkill, removeSkill } = useResumeStore();
  const [input, setInput] = useState('');

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && input.trim()) { e.preventDefault(); addSkill(input.trim()); setInput(''); }
  }

  return (
    <div className="space-y-5">
      <h2 className="text-lg font-semibold text-primary-900">Skills</h2>
      <p className="text-sm text-primary-400">Add skills that match the job description. Press Enter to add each skill.</p>
      <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown} placeholder="Type a skill and press Enter..." className="w-full px-4 py-2.5 rounded-lg border border-primary-200 text-sm placeholder:text-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all" />
      <div className="flex flex-wrap gap-2">
        {resumeData.skills.map((skill, index) => (
          <span key={index} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium bg-secondary-50 text-secondary-700 rounded-lg group">
            {skill}
            <button onClick={() => removeSkill(index)} className="opacity-0 group-hover:opacity-100 transition-opacity"><X className="w-3.5 h-3.5 text-secondary-400 hover:text-error-500" /></button>
          </span>
        ))}
      </div>
      {resumeData.skills.length === 0 && <p className="text-xs text-primary-300">No skills added yet. Aim for 5-10 skills relevant to your target role.</p>}
    </div>
  );
}
