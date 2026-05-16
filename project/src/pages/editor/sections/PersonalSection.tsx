import { useResumeStore } from '../../../stores/resumeStore';
import Input from '../../../components/ui/Input';

export default function PersonalSection() {
  const { resumeData, updateField } = useResumeStore();
  return (
    <div className="space-y-5">
      <h2 className="text-lg font-semibold text-primary-900">Personal Information</h2>
      <p className="text-sm text-primary-400">Start with your basic contact details.</p>
      <div className="grid sm:grid-cols-2 gap-4">
        <Input label="Full Name" value={resumeData.fullName} onChange={(e) => updateField('fullName', e.target.value)} placeholder="John Doe" />
        <Input label="Job Title" value={resumeData.jobTitle} onChange={(e) => updateField('jobTitle', e.target.value)} placeholder="Software Engineer" />
        <Input label="Email" type="email" value={resumeData.email} onChange={(e) => updateField('email', e.target.value)} placeholder="john@example.com" />
        <Input label="Phone" type="tel" value={resumeData.phone} onChange={(e) => updateField('phone', e.target.value)} placeholder="+1 (555) 123-4567" />
        <Input label="Location" value={resumeData.location} onChange={(e) => updateField('location', e.target.value)} placeholder="San Francisco, CA" />
        <Input label="Website" value={resumeData.website} onChange={(e) => updateField('website', e.target.value)} placeholder="johndoe.com" />
        <Input label="LinkedIn" value={resumeData.linkedin} onChange={(e) => updateField('linkedin', e.target.value)} placeholder="linkedin.com/in/johndoe" />
      </div>
      <div className="pt-2">
        <label className="block text-sm font-medium text-primary-700 mb-1.5">Professional Summary</label>
        <textarea value={resumeData.summary} onChange={(e) => updateField('summary', e.target.value)} placeholder="A brief summary of your professional background..." rows={4} className="w-full px-4 py-2.5 rounded-lg border border-primary-200 text-sm placeholder:text-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all resize-none" />
      </div>
    </div>
  );
}
