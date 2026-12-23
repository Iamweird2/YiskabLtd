import { useEffect } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import type { CatalogDocument } from '../data/catalogs';
import { assetUrl } from '../lib/assetUrl';

interface PdfViewerModalProps {
  catalog: CatalogDocument | null;
  onClose: () => void;
}

export function PdfViewerModal({ catalog, onClose }: PdfViewerModalProps) {
  useEffect(() => {
    if (!catalog) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [catalog, onClose]);

  if (!catalog) return null;
  const resolvedPdfUrl = assetUrl(catalog.fileUrl) ?? catalog.fileUrl;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-950/70 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl h-[86vh] max-h-[820px] bg-white rounded-lg border border-steel-200 flex flex-col overflow-hidden shadow-2xl animate-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start sm:items-center justify-between gap-4 px-5 py-4 border-b border-steel-200 bg-steel-50">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 text-xs text-steel-500">
              <span className="font-mono">{catalog.code}</span>
              <span aria-hidden="true">·</span>
              <span>{catalog.category}</span>
              {catalog.isPlaceholder && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-navy-800 font-medium">Placeholder PDF</span>
                </>
              )}
            </div>
            <h2
              id="pdf-modal-title"
              className="mt-0.5 text-lg font-bold text-navy-900 truncate"
            >
              {catalog.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={resolvedPdfUrl}
              download={catalog.filename}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-navy-900 rounded-md hover:bg-navy-800 transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close catalog preview"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md text-steel-600 hover:bg-steel-200/70 hover:text-navy-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-steel-100 relative overflow-hidden">
          <object
            data={resolvedPdfUrl}
            type="application/pdf"
            aria-label={`${catalog.title} PDF preview`}
            className="w-full h-full"
          >
            <iframe
              src={resolvedPdfUrl}
              title={`${catalog.title} PDF preview`}
              className="w-full h-full border-0"
            />
            <div className="p-8 h-full flex flex-col items-center justify-center text-center bg-steel-50">
              <FileText className="w-10 h-10 text-steel-500 mb-3" />
              <p className="text-base font-semibold text-navy-900">
                Inline PDF preview is not available in this browser
              </p>
              <p className="mt-2 text-sm text-steel-600 max-w-md">
                Use the download button below to open or save{' '}
                <span className="font-mono text-xs">{catalog.filename}</span> directly.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <a
                  href={resolvedPdfUrl}
                  download={catalog.filename}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-navy-900 rounded-md hover:bg-navy-800 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>
                <a
                  href={resolvedPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-navy-900 bg-white border border-steel-300 rounded-md hover:bg-steel-50 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open in New Tab</span>
                </a>
              </div>
            </div>
          </object>
        </div>

        <div className="px-5 py-3 border-t border-steel-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-steel-500">
          <span className="truncate font-mono">public/catalogs/{catalog.filename}</span>
          <a
            href={resolvedPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-navy-800 hover:text-navy-950 font-medium whitespace-nowrap"
          >
            <span>Open standalone PDF</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
