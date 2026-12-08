"use client";

import dynamic from "next/dynamic";

const PdfViewer = dynamic(() => import("@/components/PdfViewer"), {
  ssr: false,
  loading: () => <main className="container py-10 text-center text-sm text-slate-600">Preparing resume preview…</main>,
});

export default function ResumePage() {
  return <PdfViewer title="Souvik Das resume" filePath="/resume/souvik-das-resume.pdf" downloadName="Souvik-Das-Resume.pdf" />;
}
