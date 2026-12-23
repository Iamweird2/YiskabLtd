import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Maximize2,
  Plus,
  X,
} from 'lucide-react';
import { useEnquiryList } from '../context/EnquiryListContext';
import type { ProductItem } from '../data/products';
import { assetUrl } from '../lib/assetUrl';
import { MediaFrame } from './MediaFrame';

interface ProductDetailModalProps {
  product: ProductItem | null;
  categoryLabel: string;
  onClose: () => void;
  onRequestQuote: (categoryLabel: string) => void;
}

export function ProductDetailModal({
  product,
  categoryLabel,
  onClose,
  onRequestQuote,
}: ProductDetailModalProps) {
  const { hasItem, addItem, removeItem } = useEnquiryList();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setLightboxOpen(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [product, lightboxOpen, onClose]);

  if (!product) return null;

  const isSaved = hasItem(product.id);
  const resolvedImage = assetUrl(product.image);

  const toggleSave = () => {
    if (isSaved) {
      removeItem(product.id);
    } else {
      addItem({
        id: product.id,
        label: product.name,
        category: categoryLabel,
        details: product.applications,
      });
    }
  };

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-detail-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy-950/70 backdrop-blur-[2px]"
        onClick={onClose}
      >
        <div
          className="w-full max-w-4xl bg-white rounded-lg border border-steel-200 overflow-hidden shadow-2xl animate-enter grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Image column */}
          <div
            className={`md:col-span-6 relative group flex flex-col border-b md:border-b-0 md:border-r border-steel-200 ${
              product.imageFit === 'contain' ? 'bg-white' : 'bg-steel-100'
            }`}
          >
            <MediaFrame
              src={product.image}
              alt={product.imageAlt}
              aspectClass="aspect-[4/3] md:aspect-auto md:flex-1 md:min-h-[380px]"
              imageFit={product.imageFit}
              imagePosition={product.imagePosition}
              cropBottomWatermark={product.cropBottomWatermark}
              category={product.category}
              placeholderSlot={product.placeholderSlot}
            />
            {resolvedImage && (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Enlarge equipment image"
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-navy-900/85 hover:bg-brand-red rounded-md backdrop-blur-xs transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Zoom {product.imageFit === 'contain' ? 'drawing' : 'photo'}</span>
              </button>
            )}
          </div>

          {/* Content column */}
          <div className="md:col-span-6 p-6 sm:p-7 flex flex-col justify-between gap-6 overflow-y-auto">
            <div>
              <div className="flex items-start justify-between gap-4">
                <p className="text-xs text-steel-500">
                  {categoryLabel}
                  {product.photoNote && (
                    <>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{product.photoNote}</span>
                    </>
                  )}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close product details"
                  className="inline-flex items-center justify-center w-9 h-9 -mt-2 -mr-2 rounded-md text-steel-500 hover:bg-steel-100 hover:text-navy-900 transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h2
                id="product-detail-title"
                className="mt-2 text-2xl font-bold tracking-tight text-navy-900"
              >
                {product.name}
              </h2>

              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-steel-600">
                {product.shortDescription}
              </p>

              <div className="mt-5 pt-5 border-t border-steel-200">
                <h3 className="text-xs font-semibold text-navy-900">
                  Custom fabrication options
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-steel-600">
                  {product.customOptions.map((option) => (
                    <li key={option} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="text-navy-700 font-bold leading-5"
                      >
                        –
                      </span>
                      <span>{option}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-4 border-t border-steel-100">
                <p className="text-xs text-steel-500">
                  Applications: {product.applications}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={toggleSave}
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] text-sm font-semibold rounded-md border transition-colors whitespace-nowrap ${
                  isSaved
                    ? 'bg-steel-100 border-navy-800 text-navy-900'
                    : 'bg-white border-steel-300 text-navy-900 hover:bg-steel-50'
                }`}
              >
                {isSaved ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>In Enquiry List</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Add to Enquiry List</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!isSaved) {
                    addItem({
                      id: product.id,
                      label: product.name,
                      category: categoryLabel,
                      details: product.applications,
                    });
                  }
                  onClose();
                  onRequestQuote(categoryLabel);
                }}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-navy-900 rounded-md hover:bg-navy-800 transition-colors whitespace-nowrap"
              >
                <span>Request Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen photo/drawing lightbox */}
      {lightboxOpen && resolvedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full-size view of ${product.name}`}
          className={`fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8 ${
            product.imageFit === 'contain' ? 'bg-navy-950/80' : 'bg-navy-950/92'
          }`}
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close enlarged view"
            className="absolute top-4 right-4 inline-flex items-center justify-center w-11 h-11 rounded-md bg-white/15 text-white hover:bg-brand-red transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={resolvedImage}
            alt={product.imageAlt}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className={`max-w-full max-h-[85vh] object-contain rounded-md shadow-2xl ${
              product.imageFit === 'contain' ? 'bg-white p-4 sm:p-6' : ''
            }`}
          />
        </div>
      )}
    </>
  );
}
