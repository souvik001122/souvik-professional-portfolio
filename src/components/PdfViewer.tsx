"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Document, Page, pdfjs } from "react-pdf";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

type PdfViewerProps = {
  title: string;
  filePath: string;
  downloadName: string;
};

export default function PdfViewer({ title, filePath, downloadName }: PdfViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [pageCount, setPageCount] = useState(0);
  const [loadError, setLoadError] = useState(false);

  const updateWidth = useCallback(() => {
    if (containerRef.current) {
      setContainerWidth(Math.floor(containerRef.current.clientWidth));
    }
  }, []);

  useEffect(() => {
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [updateWidth]);

  return (
    <main className="container py-6 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Link href="/#about" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-700">
            <ArrowLeft size={16} /> Back to portfolio
          </Link>
          <div className="flex flex-wrap gap-2">
            <a href={filePath} target="_blank" rel="noreferrer" className="btn-secondary" aria-label={`Open ${title} PDF in a new tab`}>
              <ExternalLink size={15} /> Open PDF
            </a>
            <a href={filePath} download={downloadName} className="btn-primary">
              <Download size={15} /> Download PDF
            </a>
          </div>
        </header>

        <section aria-label={`${title} PDF viewer`} className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 p-2 shadow-sm sm:p-5">
          <div ref={containerRef} className="mx-auto flex min-h-80 max-w-[850px] flex-col items-center gap-4">
            {loadError ? (
              <div role="alert" className="m-auto max-w-md p-8 text-center">
                <p className="font-semibold text-slate-900">The PDF preview could not load in this browser.</p>
                <p className="mt-2 text-sm text-slate-600">Open the original PDF in a new tab or download it using the buttons above.</p>
              </div>
            ) : (
              <Document
                file={filePath}
                onLoadSuccess={({ numPages }) => setPageCount(numPages)}
                onLoadError={() => setLoadError(true)}
                loading={<p className="m-auto p-10 text-sm text-slate-600">Loading PDF preview…</p>}
                error={<p className="m-auto p-10 text-sm text-slate-600">Unable to display the PDF preview.</p>}
                className="flex w-full flex-col items-center gap-4"
              >
                {Array.from({ length: pageCount }, (_, index) => (
                  <Page
                    key={`${downloadName}-page-${index + 1}`}
                    pageNumber={index + 1}
                    width={containerWidth ? Math.min(containerWidth, 850) : undefined}
                    renderTextLayer
                    renderAnnotationLayer
                    className="max-w-full overflow-hidden rounded-sm bg-white shadow-md"
                  />
                ))}
              </Document>
            )}
          </div>
        </section>
        <p className="mt-3 text-center text-xs text-slate-500">
          {title} · Original PDF preview{pageCount > 0 ? ` · ${pageCount} ${pageCount === 1 ? "page" : "pages"}` : ""}
        </p>
      </div>
    </main>
  );
}
