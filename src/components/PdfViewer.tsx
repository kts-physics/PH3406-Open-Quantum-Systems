import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Loader2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

import { assetUrl } from '../lib/assetUrl';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfViewerProps {
  pdfUrl: string;
  title: string;
  targetPage?: number;
}

export const PdfViewer: React.FC<PdfViewerProps> = ({
  pdfUrl,
  title,
  targetPage = 1,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNum, setPageNum] = useState<number>(Math.max(1, targetPage));
  const [scale, setScale] = useState<number>(1.25);
  const [loadingDoc, setLoadingDoc] = useState<boolean>(true);
  const [renderingPage, setRenderingPage] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let loadedDoc: pdfjsLib.PDFDocumentProxy | null = null;

    setLoadingDoc(true);
    setErrorMsg(null);
    setPdfDoc(null);

    const resolvedPdfUrl = assetUrl(pdfUrl);
    const loadingTask = pdfjsLib.getDocument({
      url: resolvedPdfUrl,
      verbosity: 0,
    });

    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          void doc.cleanup();
          return;
        }
        loadedDoc = doc;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        const clamped = Math.min(Math.max(1, targetPage), doc.numPages);
        setPageNum(clamped);
        setLoadingDoc(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setErrorMsg(err instanceof Error ? err.message : 'Unable to load PDF document.');
        setLoadingDoc(false);
      });

    return () => {
      cancelled = true;
      void loadingTask.destroy();
      if (loadedDoc) {
        void loadedDoc.cleanup();
      }
    };
  }, [pdfUrl]);

  useEffect(() => {
    if (numPages > 0) {
      setPageNum(Math.min(Math.max(1, targetPage), numPages));
    }
  }, [targetPage, numPages]);

  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;

    let cancelled = false;
    let renderTask: pdfjsLib.RenderTask | null = null;
    setRenderingPage(true);

    pdfDoc
      .getPage(pageNum)
      .then((page) => {
        if (cancelled || !canvasRef.current) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale });

        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        renderTask = page.render({
          canvasContext: ctx,
          viewport,
          canvas,
        });
        return renderTask.promise;
      })
      .then(() => {
        if (!cancelled) {
          setRenderingPage(false);
          if (containerRef.current) {
            containerRef.current.scrollTop = 0;
          }
        }
      })
      .catch((err) => {
        if (cancelled) return;
        if (err && typeof err === 'object' && 'name' in err && err.name === 'RenderingCancelledException') {
          return;
        }
        setRenderingPage(false);
        setErrorMsg(err instanceof Error ? err.message : 'Failed to render PDF page.');
      });

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pdfDoc, pageNum, scale]);

  return (
    <div className="bg-slate-100">
      {/* PDF Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2 text-xs text-slate-700">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPageNum((p) => Math.max(1, p - 1))}
            disabled={loadingDoc || pageNum <= 1}
            className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            aria-label="Previous PDF page"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="px-2 font-mono text-[11px] text-slate-600">
            Page {numPages > 0 ? pageNum : '–'} / {numPages > 0 ? numPages : '–'}
          </span>
          <button
            type="button"
            onClick={() => setPageNum((p) => Math.min(numPages, p + 1))}
            disabled={loadingDoc || pageNum >= numPages}
            className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            aria-label="Next PDF page"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setScale((s) => Math.max(0.75, Number((s - 0.15).toFixed(2))))}
            disabled={loadingDoc || scale <= 0.75}
            className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            aria-label="Zoom out PDF"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[44px] text-center font-mono text-[11px] text-slate-600">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setScale((s) => Math.min(2.2, Number((s + 0.15).toFixed(2))))}
            disabled={loadingDoc || scale >= 2.2}
            className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            aria-label="Zoom in PDF"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <a
            href={assetUrl(pdfUrl)}
            download
            className="ml-2 inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50"
            title={`Download ${title}`}
          >
            <Download className="h-3 w-3" />
            Download
          </a>
        </div>
      </div>

      {/* PDF Canvas Viewport */}
      <div
        ref={containerRef}
        className="relative h-[520px] w-full overflow-auto bg-slate-200/70 p-4 flex justify-center items-start"
      >
        {loadingDoc ? (
          <div className="flex items-center gap-2 py-20 text-xs font-medium text-slate-600">
            <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
            <span>Loading {title}...</span>
          </div>
        ) : errorMsg ? (
          <div className="my-12 max-w-md rounded-lg border border-rose-200 bg-white p-5 text-center space-y-2">
            <p className="text-xs font-semibold text-rose-700">Could not render PDF inline</p>
            <p className="text-xs text-slate-600">{errorMsg}</p>
            <a
              href={assetUrl(pdfUrl)}
              download
              className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
            >
              <Download className="h-3.5 w-3.5" />
              Download {title}
            </a>
          </div>
        ) : (
          <div className="relative shadow-md bg-white">
            <canvas ref={canvasRef} aria-label={`${title} page ${pageNum}`} className="block" />
            {renderingPage && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/50">
                <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
