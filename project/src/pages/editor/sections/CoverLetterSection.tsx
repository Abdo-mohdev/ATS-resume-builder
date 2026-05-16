import { useResumeStore } from '../../../stores/resumeStore';

export default function CoverLetterSection() {
  const { resumeData, updateField } = useResumeStore();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-primary-900">Cover Letter</h2>
        <p className="text-sm text-primary-400 mt-1">Write a compelling cover letter to accompany your resume. Keep it concise and tailored to the role.</p>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-primary-700">Hiring Manager Name (optional)</label>
        <input
          type="text"
          value={resumeData.coverLetterManager || ''}
          onChange={(e) => updateField('coverLetterManager', e.target.value)}
          placeholder="e.g. Sarah Johnson"
          className="w-full px-4 py-2.5 rounded-lg border border-primary-200 text-sm placeholder:text-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-primary-700">Company Name (optional)</label>
        <input
          type="text"
          value={resumeData.coverLetterCompany || ''}
          onChange={(e) => updateField('coverLetterCompany', e.target.value)}
          placeholder="e.g. Google"
          className="w-full px-4 py-2.5 rounded-lg border border-primary-200 text-sm placeholder:text-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-medium text-primary-700">Cover Letter Body</label>
        <textarea
          value={resumeData.coverLetter || ''}
          onChange={(e) => updateField('coverLetter', e.target.value)}
          placeholder={`Dear Hiring Manager,\n\nI am writing to express my interest in the [Position] role at [Company]. With my background in [Field] and [X] years of experience, I am confident I can make a meaningful contribution to your team.\n\n[Paragraph 2: Highlight relevant experience and achievements]\n\n[Paragraph 3: Why this company / role excites you]\n\nThank you for considering my application. I look forward to the opportunity to discuss how I can contribute to [Company].\n\nBest regards,\n[Your Name]`}
          rows={14}
          className="w-full px-4 py-2.5 rounded-lg border border-primary-200 text-sm placeholder:text-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all resize-y leading-relaxed"
        />
        <p className="text-xs text-primary-400">{(resumeData.coverLetter || '').length} characters -- aim for 300-500</p>
      </div>
    </div>
  );
}
