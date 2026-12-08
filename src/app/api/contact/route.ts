import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";

export async function POST(request:Request){
 let body:unknown;
 try{body=await request.json();}
 catch{return NextResponse.json({error:"Please submit a valid message."},{status:400});}

 const parsed=contactSchema.safeParse(body);
 if(!parsed.success)return NextResponse.json({error:"Check the form fields and try again."},{status:400});

 const apiKey=process.env.RESEND_API_KEY;
 const recipient=process.env.CONTACT_TO_EMAIL;
 const sender=process.env.CONTACT_FROM_EMAIL;
 if(!apiKey||!recipient||!sender){
  return NextResponse.json({error:"Message delivery is not configured yet. Please try again later."},{status:503});
 }

 const {name,email,subject,message}=parsed.data;
 const safeSubject=(subject||"Portfolio inquiry").replace(/[\r\n]+/g," ").trim();
 let response:Response;
 try{
  response=await fetch("https://api.resend.com/emails",{
   method:"POST",
   cache:"no-store",
   headers:{Authorization:`Bearer ${apiKey}`,"Content-Type":"application/json"},
   body:JSON.stringify({
    from:sender,
    to:[recipient],
    reply_to:email,
    subject:`Portfolio contact: ${safeSubject}`,
    text:`Name: ${name}\nEmail: ${email}\nSubject: ${safeSubject}\n\n${message}`
   })
  });
 }catch{return NextResponse.json({error:"Your message could not be sent right now. Please try again later."},{status:502});}

 if(!response.ok)return NextResponse.json({error:"Your message could not be sent right now. Please try again later."},{status:502});
 return NextResponse.json({ok:true},{status:200});
}
