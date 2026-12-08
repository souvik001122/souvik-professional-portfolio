"use client";

import dynamic from "next/dynamic";

const ResumePdfViewer = dynamic(() => import("@/components/ResumePdfViewer"), {
  ssr: false,
  loading: () => <main className="container py-10 text-center text-sm text-slate-600">Preparing resume preview…</main>,
});

export default function ResumePage() {
  return <ResumePdfViewer />;
}
