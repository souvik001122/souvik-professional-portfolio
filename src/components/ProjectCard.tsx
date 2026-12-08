import Link from "next/link";
import { ArrowUpRight,Github,Globe2 } from "lucide-react";
import type { Project } from "@/data/portfolio";

const accents=["from-blue-100 via-indigo-50 to-white","from-sky-100 via-cyan-50 to-white","from-violet-100 via-blue-50 to-white","from-indigo-100 via-slate-50 to-white"];

export function ProjectCard({project,index=0}:{project:Project;index?:number}){
 return <article className="panel group flex h-full flex-col overflow-hidden rounded-2xl">
  <div className={`relative flex h-36 items-end overflow-hidden bg-gradient-to-br p-5 ${accents[index%accents.length]}`}>
   <div aria-hidden="true" className="project-orbit absolute -right-6 -top-16 h-52 w-52 rounded-full border border-blue-300/60 transition-transform duration-500 group-hover:scale-110"/>
   <div aria-hidden="true" className="absolute -right-1 top-1 h-36 w-36 rounded-full border border-sky-300/50 [transform:rotateX(65deg)_rotateZ(-28deg)]"/>
   <div className="relative flex w-full items-center justify-between gap-3"><span className="rounded-lg border border-white/80 bg-white/85 px-3 py-2 text-[10px] font-bold tracking-[.12em] text-blue-800 shadow-sm backdrop-blur">{project.category.toUpperCase()}</span><span className="rounded-full border border-white/80 bg-white/80 px-2.5 py-1 text-[10px] font-semibold text-slate-600">{project.status}</span></div>
  </div>
  <div className="flex flex-1 flex-col p-6"><h3 className="text-lg font-bold tracking-tight text-slate-900">{project.title}</h3><p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-600">{project.summary}</p>
   <div className="mt-5 flex flex-wrap gap-2">{project.stack.slice(0,5).map(technology=><span key={technology} className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[10px] font-medium text-slate-600">{technology}</span>)}</div>
   <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4"><Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 hover:text-blue-900">Project details <ArrowUpRight size={15}/></Link><div className="flex items-center gap-4">{project.github&&<a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub repository`} className="text-slate-500 transition hover:text-blue-700"><Github size={17}/></a>}{project.demo&&<a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.title} live demo`} className="text-slate-500 transition hover:text-blue-700"><Globe2 size={17}/></a>}</div></div>
  </div>
 </article>;
}
