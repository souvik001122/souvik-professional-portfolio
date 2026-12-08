"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useParams } from "next/navigation";

const PdfViewer = dynamic(() => import("@/components/PdfViewer"), {
  ssr: false,
  loading: () => <main className="container py-10 text-center text-sm text-slate-600">Preparing PDF preview…</main>,
});

const documents = {
  "research-report": {
    title: "QCCR Lab research report",
    filePath: "/research/qccr-research-report.pdf",
    downloadName: "QCCR-Research-Report.pdf",
  },
} as const;

export default function DocumentPage() {
  const { slug } = useParams<{ slug: string }>();
  const document = documents[slug as keyof typeof documents];

  if (!document) {
    return (
      <main className="container py-16 text-center">
        <h1 className="text-2xl font-semibold">Document not found</h1>
        <Link href="/#research" className="mt-4 inline-block text-sm font-medium text-blue-700">Back to portfolio</Link>
      </main>
    );
  }

  return <PdfViewer {...document} />;
}
