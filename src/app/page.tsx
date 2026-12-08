import { ArrowUpRight,BrainCircuit,Code2,Database,ExternalLink,FileText,GraduationCap,Layers3,Mail,Phone,Terminal } from "lucide-react";
import Link from "next/link";
import { HeroVisual } from "@/components/HeroVisual";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { ContactForm } from "@/components/ContactForm";
import { coursework,education,experiences,focusAreas,profile,projects,skills } from "@/data/portfolio";

const focusIcons=[Code2,BrainCircuit,Layers3];

export default function Home(){
 return <main>
  <HeroVisual/>

  <section id="about" className="section container">
   <SectionHeading eyebrow="01 / About" title="Software, machine learning, and thoughtful engineering." description="I study Computer Science & Engineering at NIT Delhi and build applications across full-stack development, computer vision, and generative AI."/>
   <div className="grid gap-8 md:grid-cols-[1.2fr_.8fr]">
    <div className="max-w-2xl space-y-5 text-sm leading-7 text-slate-600">
     <p>I enjoy taking a problem from its first sketch through implementation: shaping the user experience, building the backend, and connecting the pieces into a working product.</p>
     <p>My recent work includes a room-based chat platform, a marketplace for rural artisans, sign-language gesture recognition, and a multi-agent research copilot.</p>
    </div>
    <div className="panel rounded-2xl p-6">
     <p className="eyebrow">Profile</p>
     <div className="mt-5 grid gap-4 sm:grid-cols-2 md:grid-cols-1">
      {[{icon:GraduationCap,label:"Education",value:"B.Tech CSE · NIT Delhi"},{icon:Terminal,label:"Graduation",value:profile.graduation},{icon:Code2,label:"Languages",value:"C++ · Python · JavaScript"},{icon:Database,label:"CGPA",value:"8.28"}].map(item=><div key={item.label} className="flex items-start gap-3"><item.icon size={16} className="mt-0.5 shrink-0 text-blue-600"/><div><p className="text-[10px] font-semibold uppercase tracking-[.14em] text-slate-500">{item.label}</p><p className="mt-1 text-sm font-medium text-slate-800">{item.value}</p></div></div>)}
     </div>
    </div>
   </div>
  </section>

  <section className="border-y border-slate-200 bg-white/60 py-20">
   <div className="container"><SectionHeading eyebrow="02 / Focus areas" title="Where I do my best work" description="Three areas connect my interests in building useful software and exploring applied AI."/>
    <div className="grid gap-4 md:grid-cols-3">{focusAreas.map((area,index)=>{const Icon=focusIcons[index];return <article key={area.title} className="panel rounded-2xl p-6"><div className="mb-7 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-700"><Icon size={20}/></div><h3 className="text-base font-semibold">{area.title}</h3><p className="muted mt-3 text-sm leading-7">{area.description}</p></article>})}</div>
   </div>
  </section>

  <section id="skills" className="section container">
   <SectionHeading eyebrow="03 / Technical toolkit" title="Tools I work with" description="A selection of technologies and methods from my software, machine learning, and generative AI work."/>
   <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{skills.map((group,index)=><article key={group.group} className="panel rounded-xl p-5"><div className="flex items-center justify-between"><h3 className="text-sm font-semibold">{group.group}</h3><span className="text-[10px] font-semibold tracking-widest text-blue-600">0{index+1}</span></div><div className="mt-5 flex flex-wrap gap-2">{group.items.map(skill=><span key={skill} className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-medium text-slate-600">{skill}</span>)}</div></article>)}</div>
  </section>

  <section id="projects" className="section border-y border-slate-200 bg-[#f0f5fb]">
   <div className="container"><SectionHeading eyebrow="04 / Selected work" title="Projects built around real problems" description="Product development, computer vision, and AI systems. Each project links to its repository or live application where available."/>
    <div className="grid gap-5 md:grid-cols-2">{projects.filter(project=>project.featured).map((project,index)=><ProjectCard key={project.slug} project={project} index={index}/>)}</div>
   </div>
  </section>

  <section id="journey" className="section container">
   <SectionHeading eyebrow="05 / Experience & education" title="Learning through research and building" description="Research experience alongside my Computer Science & Engineering studies at NIT Delhi."/>
   <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_.85fr]">
    <div><h3 className="mb-5 flex items-center gap-2 text-sm font-semibold"><Layers3 size={17} className="text-blue-600"/>Research experience</h3>{experiences.map(experience=><article key={experience.role} className="panel rounded-2xl p-6"><div className="flex flex-wrap items-start justify-between gap-3"><div><h4 className="text-base font-semibold">{experience.role}</h4><p className="mt-1 text-sm text-slate-600">{experience.organization}</p><p className="mt-1 text-xs text-slate-500">{experience.location}</p></div><span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">{experience.period}</span></div><p className="muted mt-5 text-sm leading-7">{experience.detail}</p><div className="mt-5 flex flex-wrap gap-x-5 gap-y-3"><Link href="/documents/research-report" className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700 hover:text-blue-900"><FileText size={14}/>View research report <ExternalLink size={13}/></Link><a href={experience.certificate} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700 hover:text-blue-900"><GraduationCap size={14}/>View completion certificate <ExternalLink size={13}/></a></div></article>)}</div>
    <div><h3 className="mb-5 flex items-center gap-2 text-sm font-semibold"><GraduationCap size={17} className="text-blue-600"/>Education</h3><div className="space-y-3">{education.map(item=><article key={item.institution} className="panel rounded-2xl p-5"><div className="flex flex-wrap items-start justify-between gap-2"><h4 className="text-sm font-semibold">{item.qualification}</h4><span className="text-xs font-medium text-blue-700">{item.period}</span></div><p className="mt-2 text-sm text-slate-600">{item.institution}</p><p className="muted mt-3 text-xs leading-6">{item.detail}</p></article>)}</div></div>
   </div>
  </section>

  <section className="border-y border-slate-200 bg-white/60 py-20">
   <div className="container"><SectionHeading eyebrow="06 / Coursework" title="Strong computer science foundations" description="Relevant coursework from my B.Tech programme."/><div className="flex flex-wrap gap-3">{coursework.map((course,index)=><div key={course} className="panel flex items-center gap-3 rounded-xl px-4 py-3"><span className="text-[10px] font-semibold tracking-widest text-blue-600">0{index+1}</span><span className="text-sm font-medium text-slate-700">{course}</span></div>)}</div></div>
  </section>

  <section id="contact" className="section container">
   <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
    <div><SectionHeading eyebrow="07 / Contact" title="Let’s talk about opportunities." description="Reach out about placements, internships, software engineering or AI/ML roles, research, technical collaborations, and project work."/><div className="panel space-y-5 rounded-2xl p-6"><div className="flex items-start gap-3"><Phone size={17} className="mt-0.5 text-blue-600"/><div><p className="text-[10px] font-semibold uppercase tracking-[.14em] text-slate-500">Phone</p><a href={`tel:${profile.phone}`} className="mt-1 block text-sm font-medium text-slate-800 hover:text-blue-700">{profile.phone}</a></div></div><div className="flex items-start gap-3"><Mail size={17} className="mt-0.5 text-blue-600"/><div><p className="text-[10px] font-semibold uppercase tracking-[.14em] text-slate-500">Email</p><a href={`mailto:${profile.email}`} className="mt-1 block break-all text-sm font-medium text-slate-800 hover:text-blue-700">{profile.email}</a></div></div><div className="flex items-start gap-3"><GraduationCap size={17} className="mt-0.5 text-blue-600"/><div><p className="text-[10px] font-semibold uppercase tracking-[.14em] text-slate-500">Location</p><p className="mt-1 text-sm font-medium text-slate-800">{profile.location}</p></div></div><div className="flex flex-wrap gap-3 border-t border-slate-100 pt-5"><a href={profile.github} target="_blank" rel="noreferrer" className="btn-secondary !px-4 !py-2.5">GitHub <ArrowUpRight size={14}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-secondary !px-4 !py-2.5">LinkedIn <ArrowUpRight size={14}/></a></div></div></div>
    <ContactForm/>
   </div>
  </section>
 </main>;
}
