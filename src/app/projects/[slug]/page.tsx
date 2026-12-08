import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft,ArrowUpRight,ExternalLink,Github,Globe2 } from "lucide-react";
import { projects } from "@/data/portfolio";

export function generateStaticParams(){return projects.map(project=>({slug:project.slug}));}

export default async function ProjectPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const project=projects.find(item=>item.slug===slug);
 if(!project)notFound();
 return <main className="container min-h-[75vh] py-16 sm:py-20">
  <Link href="/#projects" className="mb-10 inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition hover:text-blue-700"><ArrowLeft size={15}/>Back to selected work</Link>
  <div className="max-w-4xl"><p className="eyebrow">{project.category} / PROJECT</p><div className="mt-5 flex flex-wrap items-center gap-3"><h1 className="text-4xl font-semibold tracking-[-.045em] sm:text-6xl">{project.title}</h1><span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">{project.status}</span></div><p className="muted mt-6 max-w-3xl text-lg leading-8">{project.summary}</p></div>
  <div className="mt-12 grid max-w-5xl items-start gap-5 md:grid-cols-[1fr_300px]">
   <div className="space-y-5"><article className="panel rounded-2xl p-7"><h2 className="text-lg font-semibold">Project context</h2><p className="muted mt-4 text-sm leading-7">{project.problem}</p></article><article className="panel rounded-2xl p-7"><h2 className="text-lg font-semibold">Implementation</h2><p className="muted mt-4 text-sm leading-7">{project.approach}</p></article></div>
   <aside className="panel rounded-2xl p-6"><p className="eyebrow">Technology</p><div className="mt-4 flex flex-wrap gap-2">{project.stack.map(technology=><span key={technology} className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[10px] font-medium text-slate-600">{technology}</span>)}</div><div className="mt-6 space-y-3">{project.github&&<a href={project.github} target="_blank" rel="noreferrer" className="btn-secondary w-full">GitHub repository <Github size={14}/><ArrowUpRight size={14}/></a>}{project.demo&&<a href={project.demo} target="_blank" rel="noreferrer" className="btn-primary w-full">Open live project <Globe2 size={14}/><ExternalLink size={13}/></a>}</div></aside>
  </div>
 </main>;
}
