export interface UserProfile {
  id: string; email: string; full_name: string; avatar_url: string; created_at: string;
}

export interface Experience {
  id: string; company: string; position: string; startDate: string; endDate: string; current: boolean; description: string;
}

export interface Education {
  id: string; institution: string; degree: string; field: string; startDate: string; endDate: string; description: string;
}

export interface Project {
  id: string; name: string; description: string; url: string; technologies: string[];
}

export interface ResumeData {
  fullName: string; jobTitle: string; email: string; phone: string; location: string;
  website: string; linkedin: string; summary: string;
  experiences: Experience[]; education: Education[]; skills: string[];
  projects: Project[]; certifications: string[]; languages: string[];
  templateId: string; fontFamily: string; fontSize: number; primaryColor: string; layout: 'single' | 'two-column';
  coverLetter: string; coverLetterManager: string; coverLetterCompany: string;
}

export interface Resume {
  id: string; user_id: string; title: string; slug: string; data: ResumeData;
  ats_score: number; created_at: string; updated_at: string;
}

export type TemplateCategory = 'professional' | 'modern' | 'creative' | 'minimal' | 'executive';

export interface Template {
  id: string; name: string; category: TemplateCategory; description: string;
  thumbnail: string; trending: boolean; premium: boolean;
}

export interface ATSCheck {
  id: string; label: string; passed: boolean; score: number; message: string; category: 'content' | 'formatting' | 'keywords' | 'structure';
}

export interface ATSReport { overallScore: number; checks: ATSCheck[]; }
