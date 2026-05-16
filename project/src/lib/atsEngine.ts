import type { ResumeData, ATSCheck, ATSReport } from '../types';

function checkContactInfo(data: ResumeData): ATSCheck {
  const hasEmail = data.email.length > 0; const hasPhone = data.phone.length > 0; const hasName = data.fullName.length > 0;
  const score = [hasEmail, hasPhone, hasName].filter(Boolean).length;
  return { id: 'contact-info', label: 'Contact Information', passed: hasEmail && hasPhone && hasName, score: Math.round((score / 3) * 100), message: !hasName ? 'Add your full name' : !hasEmail ? 'Add your email address' : !hasPhone ? 'Add your phone number' : 'All contact info present', category: 'content' };
}

function checkSummary(data: ResumeData): ATSCheck {
  const hasSummary = data.summary.length > 0; const isLongEnough = data.summary.length >= 50;
  return { id: 'summary', label: 'Professional Summary', passed: isLongEnough, score: hasSummary ? (isLongEnough ? 100 : 50) : 0, message: !hasSummary ? 'Add a professional summary' : !isLongEnough ? 'Summary is too short (aim for 50+ characters)' : 'Summary looks good', category: 'content' };
}

function checkExperience(data: ResumeData): ATSCheck {
  const hasExperience = data.experiences.length > 0; const hasDescriptions = data.experiences.every((e) => e.description.length > 0);
  return { id: 'experience', label: 'Work Experience', passed: hasExperience && hasDescriptions, score: hasExperience ? (hasDescriptions ? 100 : 60) : 0, message: !hasExperience ? 'Add at least one work experience' : !hasDescriptions ? 'Add descriptions to your experience entries' : 'Experience section looks complete', category: 'content' };
}

function checkEducation(data: ResumeData): ATSCheck {
  const hasEducation = data.education.length > 0;
  return { id: 'education', label: 'Education', passed: hasEducation, score: hasEducation ? 100 : 0, message: hasEducation ? 'Education section present' : 'Add your education history', category: 'content' };
}

function checkSkills(data: ResumeData): ATSCheck {
  const count = data.skills.length;
  return { id: 'skills', label: 'Skills', passed: count >= 5, score: count >= 5 ? 100 : count >= 1 ? 50 : 0, message: count === 0 ? 'Add your skills' : count < 5 ? `Only ${count} skills listed (aim for 5+)` : `${count} skills listed -- great`, category: 'keywords' };
}

function checkKeywords(data: ResumeData): ATSCheck {
  const allText = [data.summary, ...data.experiences.map((e) => e.description), ...data.experiences.map((e) => e.position), ...data.projects.map((p) => p.description)].join(' ').toLowerCase();
  const actionVerbs = ['managed', 'led', 'developed', 'created', 'implemented', 'designed', 'improved', 'increased', 'reduced', 'achieved', 'delivered', 'built', 'launched', 'optimized', 'collaborated'];
  const found = actionVerbs.filter((v) => allText.includes(v)).length;
  return { id: 'keywords', label: 'Action Verbs & Keywords', passed: found >= 5, score: Math.min(100, Math.round((found / 5) * 100)), message: found === 0 ? 'Use action verbs like "managed", "developed", "led"' : found < 5 ? `Found ${found} action verbs (aim for 5+)` : `${found} action verbs found -- excellent`, category: 'keywords' };
}

function checkResumeLength(data: ResumeData): ATSCheck {
  const allText = [data.summary, data.fullName, data.jobTitle, ...data.experiences.map((e) => `${e.position} ${e.company} ${e.description}`), ...data.education.map((e) => `${e.institution} ${e.degree} ${e.field} ${e.description}`), ...data.skills, ...data.projects.map((p) => `${p.name} ${p.description}`)].join(' ').split(/\s+/).filter(Boolean).length;
  const isIdeal = allText >= 200 && allText <= 800;
  return { id: 'length', label: 'Resume Length', passed: isIdeal, score: isIdeal ? 100 : allText < 200 ? 40 : 70, message: allText < 200 ? `Only ~${allText} words (aim for 300-600)` : allText > 800 ? `~${allText} words -- may be too long for one page` : `~${allText} words -- good length`, category: 'formatting' };
}

function checkFormatting(data: ResumeData): ATSCheck {
  const hasStandardFont = ['Inter', 'Arial', 'Helvetica', 'Calibri', 'Georgia', 'Merriweather'].includes(data.fontFamily);
  const hasReasonableSize = data.fontSize >= 10 && data.fontSize <= 16;
  const score = [hasStandardFont, hasReasonableSize].filter(Boolean).length;
  return { id: 'formatting', label: 'ATS-Safe Formatting', passed: hasStandardFont && hasReasonableSize, score: Math.round((score / 2) * 100), message: !hasStandardFont ? 'Use a standard font for ATS compatibility' : !hasReasonableSize ? 'Font size should be between 10-16pt' : 'Formatting is ATS-safe', category: 'formatting' };
}

function checkStructure(data: ResumeData): ATSCheck {
  const hasPersonal = data.fullName.length > 0 && data.jobTitle.length > 0;
  const hasCore = data.experiences.length > 0 || data.education.length > 0;
  const hasExtras = data.skills.length > 0 || data.projects.length > 0;
  const score = [hasPersonal, hasCore, hasExtras].filter(Boolean).length;
  return { id: 'structure', label: 'Resume Structure', passed: hasPersonal && hasCore, score: Math.round((score / 3) * 100), message: !hasPersonal ? 'Add your name and job title' : !hasCore ? 'Add experience or education' : !hasExtras ? 'Consider adding skills or projects' : 'Resume structure is well-organized', category: 'structure' };
}

export function calculateATSScore(data: ResumeData): ATSReport {
  const checks: ATSCheck[] = [checkContactInfo(data), checkSummary(data), checkExperience(data), checkEducation(data), checkSkills(data), checkKeywords(data), checkResumeLength(data), checkFormatting(data), checkStructure(data)];
  const weights: Record<string, number> = { content: 1.5, keywords: 1.3, formatting: 1.0, structure: 1.2 };
  let totalWeight = 0; let weightedSum = 0;
  checks.forEach((c) => { const w = weights[c.category] || 1; weightedSum += c.score * w; totalWeight += w; });
  return { overallScore: Math.round(weightedSum / totalWeight), checks };
}
