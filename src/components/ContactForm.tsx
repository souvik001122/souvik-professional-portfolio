"use client";
import { useState } from "react";

type FormStatus="idle"|"sending"|"success"|"error";

export function ContactForm(){
 const [status,setStatus]=useState<FormStatus>("idle");
 const [feedback,setFeedback]=useState("");

 async function submit(event:React.FormEvent<HTMLFormElement>){
  event.preventDefault();
  setStatus("sending");
  setFeedback("");
  const form=event.currentTarget;
  const values=Object.fromEntries(new FormData(form).entries());
  try{
   const response=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(values)});
   const result=await response.json();
   if(!response.ok)throw new Error(result.error||"Your message could not be sent. Please try again later.");
   form.reset();
   setStatus("success");
   setFeedback("Your message has been submitted. Thanks for reaching out.");
  }catch(error){
   setStatus("error");
   setFeedback(error instanceof Error?error.message:"Your message could not be sent. Please try again later.");
  }
 }

 return <form onSubmit={submit} className="panel space-y-4 rounded-2xl p-6 sm:p-7">
  <div className="grid gap-4 sm:grid-cols-2">
   <div><label htmlFor="contact-name" className="mb-2 block text-xs font-medium text-slate-700">Name</label><input id="contact-name" name="name" required minLength={2} maxLength={80} autoComplete="name" placeholder="Your name"/></div>
   <div><label htmlFor="contact-email" className="mb-2 block text-xs font-medium text-slate-700">Email</label><input id="contact-email" name="email" type="email" required maxLength={160} autoComplete="email" placeholder="you@example.com"/></div>
  </div>
  <div><label htmlFor="contact-subject" className="mb-2 block text-xs font-medium text-slate-700">Subject <span className="font-normal text-slate-400">(optional)</span></label><input id="contact-subject" name="subject" maxLength={120} placeholder="Placement / role / collaboration"/></div>
  <div><label htmlFor="contact-message" className="mb-2 block text-xs font-medium text-slate-700">Message</label><textarea id="contact-message" name="message" rows={5} required minLength={10} maxLength={3000} placeholder="Tell me about the opportunity or project..."/></div>
  <button type="submit" disabled={status==="sending"} className="btn-primary w-full disabled:cursor-wait disabled:opacity-60">{status==="sending"?"Sending…":"Send message"}</button>
  {feedback&&<p role="status" aria-live="polite" className={`text-xs leading-5 ${status==="success"?"text-emerald-700":"text-rose-700"}`}>{feedback}</p>}
 </form>;
}
