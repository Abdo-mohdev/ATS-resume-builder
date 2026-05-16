import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../../../stores/resumeStore';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

export default function EducationSection() {
  const { resumeData, addEducation, updateEducation, removeEducation } = useResumeStore();
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-primary-900">Education</h2>
        <Button variant="ghost" size="sm" onClick={addEducation}><Plus className="w-4 h-4" />Add</Button>
      </div>
      {resumeData.education.length === 0 ? (
        <div className="text-center py-8 border-2 border-dashed border-primary-100 rounded-xl">
          <p className="text-sm text-primary-400">No education entries yet</p>
          <Button variant="ghost" size="sm" onClick={addEducation} className="mt-3"><Plus className="w-4 h-4" />Add Education</Button>
        </div>
      ) : (
        <AnimatePresence>
          {resumeData.education.map((edu, index) => (
            <motion.div key={edu.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -20 }} className="p-4 border border-gray-100 rounded-xl space-y-4 bg-gray-50/50">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-primary-600">Education {index + 1}</span>
                <button onClick={() => removeEducation(edu.id)} className="p-1 rounded hover:bg-error-50 text-error-400 hover:text-error-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <Input label="Institution" value={edu.institution} onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)} placeholder="MIT" />
                <Input label="Degree" value={edu.degree} onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)} placeholder="Bachelor of Science" />
                <Input label="Field of Study" value={edu.field} onChange={(e) => updateEducation(edu.id, 'field', e.target.value)} placeholder="Computer Science" />
                <Input label="Start Date" value={edu.startDate} onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)} placeholder="Sep 2018" />
                <Input label="End Date" value={edu.endDate} onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)} placeholder="Jun 2022" />
              </div>
              <div><label className="block text-sm font-medium text-primary-700 mb-1.5">Description (optional)</label><textarea value={edu.description} onChange={(e) => updateEducation(edu.id, 'description', e.target.value)} placeholder="GPA, honors, relevant coursework..." rows={2} className="w-full px-4 py-2.5 rounded-lg border border-primary-200 text-sm placeholder:text-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all resize-none" /></div>
            </motion.div>
          ))}
        </AnimatePresence>
      )}
    </div>
  );
}
