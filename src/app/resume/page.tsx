import Link from "next/link";
import { ArrowLeft,Download,ExternalLink } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function ResumePage(){
 return <main className="container min-h-[75vh] py-10 sm:py-14">
  <div className="mb-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
   <div>
    <Link href="/#about" className="mb-5 inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition hover:text-blue-700"><ArrowLeft size={14}/>Back to portfolio</Link>
    <p className="eyebrow">Resume</p>
    <h1 className="mt-2 text-3xl font-semibold tracking-tight">{profile.name}</h1>
    <p className="muted mt-2 text-sm">View the PDF here, or download a copy.</p>
   </div>
   <a href={profile.resume} download className="btn-primary w-fit"><Download size={15}/>Download PDF</a>
  </div>
  <div className="panel overflow-hidden rounded-2xl p-2 sm:p-3">
   <object data={`${profile.resume}#view=FitH`} type="application/pdf" aria-label={`${profile.name} resume PDF`} className="h-[78vh] min-h-[620px] w-full rounded-xl bg-slate-100">
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 p-8 text-center">
     <p className="text-sm text-slate-600">This browser can’t preview the PDF inline.</p>
     <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-secondary">Open PDF <ExternalLink size={14}/></a>
    </div>
   </object>
  </div>
 </main>;
}
