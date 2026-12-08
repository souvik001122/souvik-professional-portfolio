import Link from "next/link";
import { ArrowLeft,Download,ExternalLink } from "lucide-react";
import { coursework,education,experiences,profile,projects,skills } from "@/data/portfolio";

export default function ResumePage(){
 return <main className="container py-8 sm:py-12">
  <div className="mx-auto max-w-4xl">
   <div className="mb-5 flex flex-wrap items-center justify-between gap-3 print:hidden">
    <Link href="/#about" className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition hover:text-blue-700"><ArrowLeft size={14}/>Back to portfolio</Link>
    <a href={profile.resume} download className="btn-primary"><Download size={15}/>Download original PDF</a>
   </div>

   <article className="resume-document rounded-2xl border border-slate-200 bg-white px-6 py-8 shadow-sm sm:px-10 sm:py-10">
    <header className="border-b-2 border-slate-900 pb-5 text-center sm:text-left">
     <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{profile.name}</h1>
     <p className="mt-2 text-sm font-medium text-slate-700">{profile.subtitle}</p>
     <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-slate-600 sm:justify-start">
      <span>{profile.location}</span><a href={`tel:${profile.phone}`} className="hover:text-blue-700">{profile.phone}</a><a href={`mailto:${profile.email}`} className="hover:text-blue-700">{profile.email}</a>
     </div>
     <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-blue-700 sm:justify-start">
      <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode</a><a href={profile.takeUforward} target="_blank" rel="noreferrer">takeUforward</a>
     </div>
    </header>

    <section className="resume-section">
     <h2>Education</h2>
     <div className="space-y-4">{education.map(item=><div key={item.institution}>
      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"><h3>{item.qualification}</h3><span className="text-xs text-slate-600">{item.period}</span></div>
      <p className="mt-1 text-sm text-slate-700">{item.institution}</p><p className="mt-1 text-xs text-slate-600">{item.detail}</p>
     </div>)}</div>
     <h3 className="mt-5">Relevant Coursework</h3><p className="mt-2 text-xs leading-6 text-slate-700">{coursework.join(" · ")}</p>
    </section>

    <section className="resume-section">
     <h2>Projects</h2>
     <div className="space-y-5">{projects.map(project=><div key={project.slug}>
      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"><h3>{project.title}</h3><span className="text-xs text-slate-600">{project.stack.join(" · ")}</span></div>
      <p className="mt-1 text-xs leading-5 text-slate-700">{project.approach}</p>
      <div className="mt-1 flex flex-wrap gap-x-4 text-xs text-blue-700">{project.github&&<a href={project.github} target="_blank" rel="noreferrer">GitHub <ExternalLink size={10} className="inline"/></a>}{project.demo&&<a href={project.demo} target="_blank" rel="noreferrer">Live project <ExternalLink size={10} className="inline"/></a>}</div>
     </div>)}</div>
    </section>

    <section className="resume-section">
     <h2>Experience</h2>
     {experiences.map(item=><div key={item.role}>
      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"><h3>{item.role} · {item.organization}</h3><span className="text-xs text-slate-600">{item.period}</span></div>
      <p className="mt-1 text-xs text-slate-600">{item.location}</p><p className="mt-2 text-xs leading-5 text-slate-700">{item.detail}</p>
      <div className="mt-2 flex flex-wrap gap-x-4 text-xs text-blue-700"><a href={item.researchReport} target="_blank" rel="noreferrer">Research report <ExternalLink size={10} className="inline"/></a><a href={item.certificate} target="_blank" rel="noreferrer">Completion certificate <ExternalLink size={10} className="inline"/></a></div>
     </div>)}
    </section>

    <section className="resume-section border-b-0 pb-0">
     <h2>Technical Skills</h2>
     <div className="space-y-2">{skills.map(group=><p key={group.group} className="text-xs leading-5 text-slate-700"><strong className="text-slate-900">{group.group}: </strong>{group.items.join(", ")}</p>)}</div>
    </section>
   </article>
  </div>
 </main>;
}
