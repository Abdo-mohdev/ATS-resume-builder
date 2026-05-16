import type { ResumeData } from '../../types';

interface ResumePreviewProps { data: ResumeData; }

export default function ResumePreview({ data }: ResumePreviewProps) {
  const hasContent = data.fullName || data.experiences.length > 0 || data.education.length > 0 || data.skills.length > 0;
  if (!hasContent) return <div className="flex items-center justify-center h-full text-primary-300 text-sm">Start filling in your details to see the preview</div>;
  const fontFamily = data.fontFamily || 'Inter';
  if (data.layout === 'two-column') return <TwoColumnLayout data={data} fontFamily={fontFamily} />;
  return <SingleColumnLayout data={data} fontFamily={fontFamily} />;
}

function SingleColumnLayout({ data, fontFamily }: { data: ResumeData; fontFamily: string }) {
  return (
    <div id="resume-preview" className="bg-white shadow-elevated rounded-lg p-8" style={{ fontFamily, fontSize: `${data.fontSize}px`, color: data.primaryColor }}>
      <header className="text-center border-b-2 pb-4 mb-4" style={{ borderColor: data.primaryColor }}>
        {data.fullName && <h1 className="text-2xl font-bold tracking-tight" style={{ color: data.primaryColor }}>{data.fullName}</h1>}
        {data.jobTitle && <p className="text-sm mt-1 opacity-70">{data.jobTitle}</p>}
        <div className="flex flex-wrap justify-center gap-3 mt-2 text-xs opacity-60">
          {data.email && <span>{data.email}</span>}{data.phone && <span>{data.phone}</span>}{data.location && <span>{data.location}</span>}{data.website && <span>{data.website}</span>}{data.linkedin && <span>{data.linkedin}</span>}
        </div>
      </header>
      {data.summary && <section className="mb-4"><h2 className="text-sm font-bold uppercase tracking-wider mb-2" style={{ color: data.primaryColor }}>Summary</h2><p className="text-xs leading-relaxed opacity-80">{data.summary}</p></section>}
      {data.experiences.length > 0 && <section className="mb-4"><h2 className="text-sm font-bold uppercase tracking-wider mb-2" style={{ color: data.primaryColor }}>Experience</h2>{data.experiences.map((exp) => <div key={exp.id} className="mb-3"><div className="flex justify-between items-start"><div><span className="font-semibold text-sm">{exp.position}</span>{exp.company && <span className="text-xs opacity-60"> at {exp.company}</span>}</div><span className="text-xs opacity-50 whitespace-nowrap">{exp.startDate}{exp.startDate && (exp.endDate || exp.current) && ' - '}{exp.current ? 'Present' : exp.endDate}</span></div>{exp.description && <p className="text-xs leading-relaxed opacity-70 mt-1">{exp.description}</p>}</div>)}</section>}
      {data.education.length > 0 && <section className="mb-4"><h2 className="text-sm font-bold uppercase tracking-wider mb-2" style={{ color: data.primaryColor }}>Education</h2>{data.education.map((edu) => <div key={edu.id} className="mb-2"><div className="flex justify-between items-start"><div><span className="font-semibold text-sm">{edu.degree} {edu.field && `in ${edu.field}`}</span>{edu.institution && <span className="text-xs opacity-60">, {edu.institution}</span>}</div><span className="text-xs opacity-50 whitespace-nowrap">{edu.startDate}{edu.startDate && edu.endDate && ' - '}{edu.endDate}</span></div>{edu.description && <p className="text-xs opacity-70 mt-1">{edu.description}</p>}</div>)}</section>}
      {data.skills.length > 0 && <section className="mb-4"><h2 className="text-sm font-bold uppercase tracking-wider mb-2" style={{ color: data.primaryColor }}>Skills</h2><p className="text-xs opacity-70">{data.skills.join('  |  ')}</p></section>}
      {data.projects.length > 0 && <section className="mb-4"><h2 className="text-sm font-bold uppercase tracking-wider mb-2" style={{ color: data.primaryColor }}>Projects</h2>{data.projects.map((proj) => <div key={proj.id} className="mb-2"><div className="flex items-center gap-2"><span className="font-semibold text-sm">{proj.name}</span>{proj.url && <span className="text-xs opacity-40">({proj.url})</span>}</div>{proj.description && <p className="text-xs opacity-70 mt-0.5">{proj.description}</p>}{proj.technologies.length > 0 && <p className="text-xs opacity-50 mt-0.5">{proj.technologies.join(', ')}</p>}</div>)}</section>}
      {(data.certifications.length > 0 || data.languages.length > 0) && <section>{data.certifications.length > 0 && <div className="mb-2"><h2 className="text-sm font-bold uppercase tracking-wider mb-1" style={{ color: data.primaryColor }}>Certifications</h2><p className="text-xs opacity-70">{data.certifications.join('  |  ')}</p></div>}{data.languages.length > 0 && <div><h2 className="text-sm font-bold uppercase tracking-wider mb-1" style={{ color: data.primaryColor }}>Languages</h2><p className="text-xs opacity-70">{data.languages.join('  |  ')}</p></div>}</section>}
    </div>
  );
}

function TwoColumnLayout({ data, fontFamily }: { data: ResumeData; fontFamily: string }) {
  return (
    <div id="resume-preview" className="bg-white shadow-elevated rounded-lg overflow-hidden" style={{ fontFamily, fontSize: `${data.fontSize}px`, color: data.primaryColor }}>
      <div className="flex">
        <div className="w-1/3 p-6 text-white" style={{ backgroundColor: data.primaryColor }}>
          {data.fullName && <h1 className="text-xl font-bold">{data.fullName}</h1>}{data.jobTitle && <p className="text-xs mt-1 opacity-80">{data.jobTitle}</p>}
          <div className="mt-4 space-y-1 text-xs opacity-80">{data.email && <p>{data.email}</p>}{data.phone && <p>{data.phone}</p>}{data.location && <p>{data.location}</p>}{data.website && <p>{data.website}</p>}{data.linkedin && <p>{data.linkedin}</p>}</div>
          {data.skills.length > 0 && <div className="mt-6"><h2 className="text-xs font-bold uppercase tracking-wider mb-2 opacity-90">Skills</h2><div className="space-y-1">{data.skills.map((skill, i) => <p key={i} className="text-xs opacity-80">{skill}</p>)}</div></div>}
          {data.languages.length > 0 && <div className="mt-6"><h2 className="text-xs font-bold uppercase tracking-wider mb-2 opacity-90">Languages</h2><div className="space-y-1">{data.languages.map((lang, i) => <p key={i} className="text-xs opacity-80">{lang}</p>)}</div></div>}
          {data.certifications.length > 0 && <div className="mt-6"><h2 className="text-xs font-bold uppercase tracking-wider mb-2 opacity-90">Certifications</h2><div className="space-y-1">{data.certifications.map((cert, i) => <p key={i} className="text-xs opacity-80">{cert}</p>)}</div></div>}
        </div>
        <div className="w-2/3 p-6">
          {data.summary && <section className="mb-4"><h2 className="text-sm font-bold uppercase tracking-wider mb-2">Summary</h2><p className="text-xs leading-relaxed opacity-80">{data.summary}</p></section>}
          {data.experiences.length > 0 && <section className="mb-4"><h2 className="text-sm font-bold uppercase tracking-wider mb-2">Experience</h2>{data.experiences.map((exp) => <div key={exp.id} className="mb-3"><div className="flex justify-between items-start"><div><span className="font-semibold text-sm">{exp.position}</span>{exp.company && <span className="text-xs opacity-60"> at {exp.company}</span>}</div><span className="text-xs opacity-50 whitespace-nowrap">{exp.startDate}{exp.startDate && (exp.endDate || exp.current) && ' - '}{exp.current ? 'Present' : exp.endDate}</span></div>{exp.description && <p className="text-xs leading-relaxed opacity-70 mt-1">{exp.description}</p>}</div>)}</section>}
          {data.education.length > 0 && <section className="mb-4"><h2 className="text-sm font-bold uppercase tracking-wider mb-2">Education</h2>{data.education.map((edu) => <div key={edu.id} className="mb-2"><div className="flex justify-between items-start"><div><span className="font-semibold text-sm">{edu.degree} {edu.field && `in ${edu.field}`}</span>{edu.institution && <span className="text-xs opacity-60">, {edu.institution}</span>}</div><span className="text-xs opacity-50 whitespace-nowrap">{edu.startDate}{edu.startDate && edu.endDate && ' - '}{edu.endDate}</span></div></div>)}</section>}
          {data.projects.length > 0 && <section><h2 className="text-sm font-bold uppercase tracking-wider mb-2">Projects</h2>{data.projects.map((proj) => <div key={proj.id} className="mb-2"><span className="font-semibold text-sm">{proj.name}</span>{proj.description && <p className="text-xs opacity-70 mt-0.5">{proj.description}</p>}{proj.technologies.length > 0 && <p className="text-xs opacity-50 mt-0.5">{proj.technologies.join(', ')}</p>}</div>)}</section>}
        </div>
      </div>
    </div>
  );
}
