import type { ResumeData } from '../types';

export function createDefaultResume(): ResumeData {
  return {
    fullName: '', jobTitle: '', email: '', phone: '', location: '',
    website: '', linkedin: '', summary: '',
    experiences: [], education: [], skills: [], projects: [],
    certifications: [], languages: [],
    templateId: 'professional-1', fontFamily: 'Inter', fontSize: 14,
    primaryColor: '#1a1a2e', layout: 'single',
    coverLetter: '', coverLetterManager: '', coverLetterCompany: '',
  };
}
