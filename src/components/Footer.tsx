import { Code2,Github,Linkedin,Terminal } from "lucide-react";
import Link from "next/link";
import { profile } from "@/data/portfolio";

export function Footer(){
 return <footer className="border-t border-slate-200 bg-white/60 py-7">
  <div className="container flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
   <div><Link href="/" className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-slate-800"><Code2 size={15} className="text-blue-700"/>{profile.name}</Link><p className="mt-2 text-[11px] text-slate-500">Computer Science & Engineering · NIT Delhi</p><p className="mt-1 text-[10px] text-slate-400">© {new Date().getFullYear()} {profile.name}</p></div>
   <nav aria-label="Social links" className="flex flex-wrap items-center gap-5 text-xs text-slate-500"><a className="inline-flex items-center gap-2 transition hover:text-blue-700" href={profile.github} target="_blank" rel="noreferrer"><Github size={15}/>GitHub</a><a className="inline-flex items-center gap-2 transition hover:text-blue-700" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15}/>LinkedIn</a><a className="inline-flex items-center gap-2 transition hover:text-blue-700" href={profile.leetcode} target="_blank" rel="noreferrer"><Terminal size={15}/>LeetCode</a><a className="inline-flex items-center gap-2 transition hover:text-blue-700" href={profile.takeUforward} target="_blank" rel="noreferrer"><Code2 size={15}/>takeUforward</a></nav>
  </div>
 </footer>;
}
