"use client";
import Link from "next/link";
import { useEffect,useState } from "react";
import { Menu,X,Code2 } from "lucide-react";
const links=[["About","#about"],["Skills","#skills"],["Projects","#projects"],["Journey","#journey"],["Contact","#contact"]];
export function Navbar(){
 const [open,setOpen]=useState(false);
 const [active,setActive]=useState("");
 useEffect(()=>{
  const sections=links.map(([,href])=>document.querySelector(href)).filter((section):section is Element=>section!==null);
  const observer=new IntersectionObserver(entries=>{
   const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
   if(visible?.target.id)setActive(`#${visible.target.id}`);
  },{rootMargin:"-20% 0px -65% 0px",threshold:[0,.25,.5]});
  sections.forEach(section=>observer.observe(section));
  return()=>observer.disconnect();
 },[]);
 return <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl"><nav className="container flex h-[76px] items-center justify-between">
  <Link href="/" className="group flex items-center gap-3 text-slate-900" aria-label="Souvik Das home"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-md shadow-blue-900/15 transition duration-200 group-hover:-translate-y-0.5 group-hover:shadow-lg group-hover:shadow-blue-900/20"><Code2 size={19}/></span><span className="flex flex-col"><span className="text-[14px] font-extrabold tracking-[.08em]">SOUVIK DAS<span className="text-blue-600">.</span></span><span className="mt-0.5 text-[9px] font-semibold tracking-[.16em] text-slate-500">SOFTWARE · AI/ML</span></span></Link>
  <div className="hidden items-center gap-2 text-[13px] font-medium text-slate-600 md:flex">{links.map(([name,href])=><a key={name} href={href} aria-current={active===href?"location":undefined} className="nav-link">{name}</a>)}</div>
  <a href="#contact" className="btn-primary hidden !rounded-lg !px-4 !py-2.5 md:inline-flex">Let’s connect ↗</a>
  <button className="text-slate-700 md:hidden" aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
 </nav>{open&&<div className="container flex flex-col gap-1 border-t border-slate-100 py-3 text-slate-700 md:hidden">{links.map(([name,href])=><a key={name} href={href} aria-current={active===href?"location":undefined} className="nav-link" onClick={()=>setOpen(false)}>{name}</a>)}</div>}</header>;
}
