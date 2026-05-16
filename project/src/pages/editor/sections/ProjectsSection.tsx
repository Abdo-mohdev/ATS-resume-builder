import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../../../stores/resumeStore';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

export default function ProjectsSection() {
  const { resumeData, addProject, updateProject, removeProject } = useResumeStore();
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-primary-900">Projects</h2>
        <Button variant="ghost" size="sm" onClick={addProject}><Plus className="w-4 h-4" />Add</Button>
      </div>
      {resumeData.projects.length === 0 ? (
        <div className="text-center py-8 border-2 border-dashed border-primary-100 rounded-xl">
          <p className="text-sm text-primary-400">No projects yet</p>
          <Button variant="ghost" size="sm" onClick={addProject} className="mt-3"><Plus className="w-4 h-4" />Add Project</Button>
        </div>
      ) : (
        <AnimatePresence>
          {resumeData.projects.map((proj, index) => (
            <motion.div key={proj.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -20 }} className="p-4 border border-gray-100 rounded-xl space-y-4 bg-gray-50/50">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-primary-600">Project {index + 1}</span>
                <button onClick={() => removeProject(proj.id)} className="p-1 rounded hover:bg-error-50 text-error-400 hover:text-error-600 transition-colors"><Trash2 className="w-4 h-4" /></button>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <Input label="Project Name" value={proj.name} onChange={(e) => updateProject(proj.id, 'name', e.target.value)} placeholder="My Awesome App" />
                <Input label="URL" value={proj.url} onChange={(e) => updateProject(proj.id, 'url', e.target.value)} placeholder="github.com/user/project" />
              </div>
              <div><label className="block text-sm font-medium text-primary-700 mb-1.5">Description</label><textarea value={proj.description} onChange={(e) => updateProject(proj.id, 'description', e.target.value)} placeholder="What does this project do?" rows={2} className="w-full px-4 py-2.5 rounded-lg border border-primary-200 text-sm placeholder:text-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all resize-none" /></div>
              <Input label="Technologies (comma-separated)" value={proj.technologies.join(', ')} onChange={(e) => updateProject(proj.id, 'technologies', e.target.value.split(',').map((t) => t.trim()).filter(Boolean))} placeholder="React, TypeScript, Node.js" />
            </motion.div>
          ))}
        </AnimatePresence>
      )}
    </div>
  );
}
