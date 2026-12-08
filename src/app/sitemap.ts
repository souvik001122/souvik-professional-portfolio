import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";

export default function sitemap():MetadataRoute.Sitemap{
 const base=(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000").replace(/\/$/,"");
 return [
  {url:base,lastModified:new Date(),changeFrequency:"monthly",priority:1},
  ...projects.map(project=>({url:`${base}/projects/${project.slug}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:.7}))
 ];
}
