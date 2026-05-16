import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../../../stores/resumeStore';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

export default function ExperienceSection() {
  const { resumeData, addExperience, updateExperience, removeExperience } = useResumeStore();
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-primary-900">Work Experience</h2>
        <Button variant="ghost" size="sm" onClick={addExperience}><Plus className="w-4 h-4" />Add</Button>
      </div>
      {resumeData.experiences.length === 0 ? (
        <div className="text-center py-8 border-2 border-dashed border-primary-100 rounded-xl">
          <p className="text-sm text-primary-400">No experience entries yet</p>
          <Button variant="ghost" size="sm" onClick={addExperience} className="mt-3"><Plus className="w-4 h-4" />Add Experience</Button>
        </div>
      ) : (
        <AnimatePresence>
          {resumeData.experiences.map((exp, index) => (
            <motion.div key={exp.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -20 }} className="p-4 border border-gray-100 rounded-xl space-y-4 bg-gray-50/50">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-primary-600">Experience {index + 1}</span>
                <button onClick={() => removeExperience(exp.id)} className="p-1 rounded hover:bg-error-50 text-error-400 hover:text-error-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <Input label="Position" value={exp.position} onChange={(e) => updateExperience(exp.id, 'position', e.target.value)} placeholder="Software Engineer" />
                <Input label="Company" value={exp.company} onChange={(e) => updateExperience(exp.id, 'company', e.target.value)} placeholder="Google" />
                <Input label="Start Date" value={exp.startDate} onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)} placeholder="Jan 2022" />
                <div className="space-y-1.5">
                  <Input label="End Date" value={exp.current ? 'Present' : exp.endDate} onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)} placeholder="Dec 2023" disabled={exp.current} />
                  <label className="flex items-center gap-2 text-xs text-primary-500">
                    <input type="checkbox" checked={exp.current} onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)} className="rounded border-primary-300 text-secondary-600 focus:ring-secondary-500" />
                    Currently working here
                  </label>
                </div>
              </div>
              <div><label className="block text-sm font-medium text-primary-700 mb-1.5">Description</label><textarea value={exp.description} onChange={(e) => updateExperience(exp.id, 'description', e.target.value)} placeholder="Describe your responsibilities..." rows={3} className="w-full px-4 py-2.5 rounded-lg border border-primary-200 text-sm placeholder:text-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all resize-none" /></div>
            </motion.div>
          ))}
        </AnimatePresence>
      )}
    </div>
  );
}
