import { create } from 'zustand';
import type { ResumeData, Experience, Education, Project } from '../types';
import { createDefaultResume } from '../data/defaultResume';
import { supabase } from '../lib/supabase';

interface ResumeStore {
  resumeId: string | null; resumeData: ResumeData; title: string; dirty: boolean; saving: boolean; activeSection: string;
  loadResume: (id: string) => Promise<void>;
  updateField: <K extends keyof ResumeData>(field: K, value: ResumeData[K]) => void;
  setTitle: (title: string) => void;
  setActiveSection: (section: string) => void;
  addExperience: () => void; updateExperience: (id: string, field: keyof Experience, value: string | boolean) => void; removeExperience: (id: string) => void;
  addEducation: () => void; updateEducation: (id: string, field: keyof Education, value: string) => void; removeEducation: (id: string) => void;
  addProject: () => void; updateProject: (id: string, field: keyof Project, value: string | string[]) => void; removeProject: (id: string) => void;
  addSkill: (skill: string) => void; removeSkill: (index: number) => void;
  addCertification: (cert: string) => void; removeCertification: (index: number) => void;
  addLanguage: (lang: string) => void; removeLanguage: (index: number) => void;
  save: () => Promise<void>;
}

function uid(): string { return Math.random().toString(36).substring(2, 9); }
let saveTimer: ReturnType<typeof setTimeout> | null = null;

function triggerAutosave(get: () => ResumeStore) {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { get().save(); }, 2000);
}

export const useResumeStore = create<ResumeStore>((set, get) => ({
  resumeId: null, resumeData: createDefaultResume(), title: 'Untitled Resume', dirty: false, saving: false, activeSection: 'personal',

  loadResume: async (id: string) => {
    const { data, error } = await supabase.from('resumes').select('*').eq('id', id).maybeSingle();
    if (!error && data) set({ resumeId: data.id, resumeData: data.data as ResumeData, title: data.title, dirty: false });
  },

  updateField: (field, value) => { set((s) => ({ resumeData: { ...s.resumeData, [field]: value }, dirty: true })); triggerAutosave(get); },
  setTitle: (title) => { set({ title, dirty: true }); triggerAutosave(get); },
  setActiveSection: (section) => set({ activeSection: section }),

  addExperience: () => { const e: Experience = { id: uid(), company: '', position: '', startDate: '', endDate: '', current: false, description: '' }; set((s) => ({ resumeData: { ...s.resumeData, experiences: [...s.resumeData.experiences, e] }, dirty: true })); triggerAutosave(get); },
  updateExperience: (id, field, value) => { set((s) => ({ resumeData: { ...s.resumeData, experiences: s.resumeData.experiences.map((e) => e.id === id ? { ...e, [field]: value } : e) }, dirty: true })); triggerAutosave(get); },
  removeExperience: (id) => { set((s) => ({ resumeData: { ...s.resumeData, experiences: s.resumeData.experiences.filter((e) => e.id !== id) }, dirty: true })); triggerAutosave(get); },

  addEducation: () => { const e: Education = { id: uid(), institution: '', degree: '', field: '', startDate: '', endDate: '', description: '' }; set((s) => ({ resumeData: { ...s.resumeData, education: [...s.resumeData.education, e] }, dirty: true })); triggerAutosave(get); },
  updateEducation: (id, field, value) => { set((s) => ({ resumeData: { ...s.resumeData, education: s.resumeData.education.map((e) => e.id === id ? { ...e, [field]: value } : e) }, dirty: true })); triggerAutosave(get); },
  removeEducation: (id) => { set((s) => ({ resumeData: { ...s.resumeData, education: s.resumeData.education.filter((e) => e.id !== id) }, dirty: true })); triggerAutosave(get); },

  addProject: () => { const p: Project = { id: uid(), name: '', description: '', url: '', technologies: [] }; set((s) => ({ resumeData: { ...s.resumeData, projects: [...s.resumeData.projects, p] }, dirty: true })); triggerAutosave(get); },
  updateProject: (id, field, value) => { set((s) => ({ resumeData: { ...s.resumeData, projects: s.resumeData.projects.map((p) => p.id === id ? { ...p, [field]: value } : p) }, dirty: true })); triggerAutosave(get); },
  removeProject: (id) => { set((s) => ({ resumeData: { ...s.resumeData, projects: s.resumeData.projects.filter((p) => p.id !== id) }, dirty: true })); triggerAutosave(get); },

  addSkill: (skill) => { set((s) => ({ resumeData: { ...s.resumeData, skills: [...s.resumeData.skills, skill] }, dirty: true })); triggerAutosave(get); },
  removeSkill: (index) => { set((s) => ({ resumeData: { ...s.resumeData, skills: s.resumeData.skills.filter((_, i) => i !== index) }, dirty: true })); triggerAutosave(get); },
  addCertification: (cert) => { set((s) => ({ resumeData: { ...s.resumeData, certifications: [...s.resumeData.certifications, cert] }, dirty: true })); triggerAutosave(get); },
  removeCertification: (index) => { set((s) => ({ resumeData: { ...s.resumeData, certifications: s.resumeData.certifications.filter((_, i) => i !== index) }, dirty: true })); triggerAutosave(get); },
  addLanguage: (lang) => { set((s) => ({ resumeData: { ...s.resumeData, languages: [...s.resumeData.languages, lang] }, dirty: true })); triggerAutosave(get); },
  removeLanguage: (index) => { set((s) => ({ resumeData: { ...s.resumeData, languages: s.resumeData.languages.filter((_, i) => i !== index) }, dirty: true })); triggerAutosave(get); },

  save: async () => {
    const { resumeId, resumeData, title } = get();
    if (!resumeId) return;
    set({ saving: true });
    await supabase.from('resumes').update({ data: resumeData, title, updated_at: new Date().toISOString() }).eq('id', resumeId);
    set({ saving: false, dirty: false });
  },
}));
