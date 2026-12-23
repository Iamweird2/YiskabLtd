import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Download,
  Eye,
  FileText,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { PdfViewerModal } from '../components/PdfViewerModal';
import { ProductDetailModal } from '../components/ProductDetailModal';
import { TankCalculator } from '../components/TankCalculator';
import { useEnquiryList } from '../context/EnquiryListContext';
import { CATALOG_DOCUMENTS, type CatalogDocument } from '../data/catalogs';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type ProductCategoryId,
  type ProductItem,
} from '../data/products';
import { assetUrl } from '../lib/assetUrl';

interface CatalogPageProps {
  selectedCategory: ProductCategoryId;
  onCategoryChange: (category: ProductCategoryId) => void;
  onEnquireAbout: (categoryLabel: string) => void;
  onGoToContact: () => void;
  onOpenSpecBuilder: () => void;
}

const CATEGORY_LABEL_MAP: Record<Exclude<ProductCategoryId, 'all'>, string> = {
  tanks: 'Storage & Mixing Tanks',
  homogenizers: 'Homogenizers',
  pipelines: 'Pipelines & Hoods',
  furniture: 'Stainless Furniture',
};

export function CatalogPage({
  selectedCategory,
  onCategoryChange,
  onEnquireAbout,
  onGoToContact,
  onOpenSpecBuilder,
}: CatalogPageProps) {
  const { hasItem, addItem, removeItem } = useEnquiryList();
  const [searchQuery, setSearchQuery] = useState('');
  const [previewCatalog, setPreviewCatalog] = useState<CatalogDocument | null>(
    null
  );
  const [detailProduct, setDetailProduct] = useState<ProductItem | null>(null);
  const [showUpdateGuide, setShowUpdateGuide] = useState(false);

  const visibleProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (!query) return true;
      const haystack = [
        item.name,
        item.shortDescription,
        item.applications,
        CATEGORY_LABEL_MAP[item.category],
        ...item.customOptions,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [selectedCategory, searchQuery]);

  const activeCategoryMeta = PRODUCT_CATEGORIES.find(
    (c) => c.id === selectedCategory
  );

  const toggleProductInList = (product: ProductItem) => {
    if (hasItem(product.id)) {
      removeItem(product.id);
    } else {
      addItem({
        id: product.id,
        label: product.name,
        category: CATEGORY_LABEL_MAP[product.category],
        details: product.applications,
      });
    }
  };

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-steel-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-18">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-brand-red">
                Products &amp; Catalogs
              </p>
              <h1 className="mt-3 text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-extrabold tracking-tight text-navy-900">
                Hygienic stainless steel equipment
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-steel-600 max-w-2xl">
                Every item can be fabricated in any size and any material grade
                requested by the client. Browse SolidWorks CAD drawings and
                workshop photos, estimate tank volumes, or download catalog PDFs.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenSpecBuilder}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-semibold text-white bg-brand-red rounded-md hover:bg-brand-red-dark transition-colors whitespace-nowrap self-start lg:self-auto shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Custom Spec Builder</span>
            </button>
          </div>

          <div className="mt-10 pt-6 border-t border-steel-200 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            <div>
              <p className="font-semibold text-navy-900">Any size &amp; capacity</p>
              <p className="mt-1 text-steel-600">
                Fabricated to match your required volume, height, and floorplan.
              </p>
            </div>
            <div>
              <p className="font-semibold text-navy-900">Any material grade</p>
              <p className="mt-1 text-steel-600">
                Steel grades, plate thickness, and surface finishes specified per client request.
              </p>
            </div>
            <div>
              <p className="font-semibold text-navy-900">Built to drawing or site</p>
              <p className="mt-1 text-steel-600">
                Engineered in SolidWorks CAD or fitted directly to customer measurements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Downloadable PDF Catalogs */}
      <section
        id="pdf-catalogs"
        className="py-14 sm:py-16 bg-steel-50/70 border-b border-steel-200/80"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-navy-900">
              PDF catalogs
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-steel-600">
              Open any brochure online or save a copy for your procurement team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CATALOG_DOCUMENTS.map((doc) => {
              const resolvedUrl = assetUrl(doc.fileUrl) ?? doc.fileUrl;
              return (
                <article
                  key={doc.id}
                  className="bg-white rounded-lg border border-steel-200 p-6 flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-xs text-steel-500 flex flex-wrap items-center gap-x-2">
                          <span className="font-mono">{doc.code}</span>
                          <span aria-hidden="true">·</span>
                          <span>{doc.category}</span>
                          {doc.isPlaceholder && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-brand-red font-medium">
                                Placeholder PDF
                              </span>
                            </>
                          )}
                        </p>
                        <h3 className="mt-2 text-lg font-bold text-navy-900">
                          {doc.title}
                        </h3>
                      </div>
                      <FileText
                        className="w-5 h-5 text-steel-400 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-steel-600">
                      {doc.description}
                    </p>
                    <p className="mt-3 text-xs text-steel-500">
                      {doc.highlights.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-steel-100 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setPreviewCatalog(doc)}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] text-xs font-semibold text-white bg-navy-900 rounded-md hover:bg-navy-800 transition-colors whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Online</span>
                    </button>
                    <a
                      href={resolvedUrl}
                      download={doc.filename}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] text-xs font-semibold text-navy-900 bg-white border border-steel-300 rounded-md hover:bg-steel-50 transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Categories, Live Search & Cards */}
      <section className="py-14 sm:py-20 bg-white border-b border-steel-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-navy-900">
                Equipment gallery
              </h2>
              {activeCategoryMeta && (
                <p className="mt-1 text-sm text-steel-600">
                  {activeCategoryMeta.description}
                </p>
              )}
            </div>

            {/* Live search input */}
            <div className="relative w-full lg:w-80">
              <Search
                className="w-4 h-4 text-steel-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search equipment or application..."
                aria-label="Search equipment catalog"
                className="w-full pl-10 pr-9 py-2.5 min-h-[42px] text-sm text-navy-900 bg-white border border-steel-300 rounded-md placeholder:text-steel-400 focus:border-navy-800 focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-steel-400 hover:text-navy-900 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Category filter bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
            <div
              role="tablist"
              aria-label="Filter equipment by category"
              className="flex flex-wrap items-center gap-1 p-1 bg-steel-100 rounded-lg self-start"
            >
              {PRODUCT_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onCategoryChange(category.id)}
                    className={`px-3.5 py-2 min-h-[36px] text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-white text-navy-900 shadow-sm'
                        : 'text-steel-600 hover:text-navy-900'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-steel-500 tabular-nums">
              Showing {visibleProducts.length} of {PRODUCTS.length} items
            </p>
          </div>

          {visibleProducts.length === 0 ? (
            <div className="p-10 rounded-lg border border-steel-200 bg-steel-50 text-center">
              <p className="text-base font-semibold text-navy-900">
                No matching equipment found
              </p>
              <p className="mt-1.5 text-sm text-steel-600">
                Try another keyword or reset the category filter to view our full range.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  onCategoryChange('all');
                }}
                className="mt-4 inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-navy-900 bg-white border border-steel-300 rounded-md hover:bg-steel-100 transition-colors"
              >
                Clear search and filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
              {visibleProducts.map((product) => {
                const inList = hasItem(product.id);
                return (
                  <article
                    key={product.id}
                    className="group bg-white rounded-lg border border-steel-200 overflow-hidden flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => setDetailProduct(product)}
                      className={`text-left block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red ${
                        product.imageFit === 'contain' ? 'border-b border-steel-100' : ''
                      }`}
                      aria-label={`View details for ${product.name}`}
                    >
                      <MediaFrame
                        src={product.image}
                        alt={product.imageAlt}
                        aspectClass="aspect-[4/3]"
                        imageFit={product.imageFit}
                        imagePosition={product.imagePosition}
                        cropBottomWatermark={product.cropBottomWatermark}
                        category={product.category}
                        placeholderSlot={product.placeholderSlot}
                      />
                    </button>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div>
                        <p className="text-xs text-steel-500">
                          {CATEGORY_LABEL_MAP[product.category]}
                          {product.photoNote && (
                            <>
                              <span aria-hidden="true" className="mx-1.5">·</span>
                              <span
                                className={
                                  product.photoNote === 'SolidWorks CAD'
                                    ? 'text-navy-800 font-medium'
                                    : undefined
                                }
                              >
                                {product.photoNote}
                              </span>
                            </>
                          )}
                        </p>
                        <button
                          type="button"
                          onClick={() => setDetailProduct(product)}
                          className="mt-2 text-left text-xl font-bold text-navy-900 hover:text-navy-700 transition-colors"
                        >
                          {product.name}
                        </button>
                        <p className="mt-2.5 text-sm leading-relaxed text-steel-600">
                          {product.shortDescription}
                        </p>
                        <p className="mt-3 text-xs text-steel-500">
                          {product.applications}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-steel-100 flex flex-wrap items-center justify-between gap-2.5">
                        <button
                          type="button"
                          onClick={() => toggleProductInList(product)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-md border transition-colors whitespace-nowrap ${
                            inList
                              ? 'bg-steel-100 border-navy-800 text-navy-900'
                              : 'bg-white border-steel-300 text-navy-900 hover:bg-steel-50'
                          }`}
                        >
                          {inList ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Added to List</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add to Enquiry</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => setDetailProduct(product)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-red hover:text-brand-red-dark transition-colors whitespace-nowrap"
                        >
                          <span>View details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Interactive Tank Capacity Calculator */}
      <section
        id="tank-calculator"
        className="py-14 sm:py-20 bg-steel-50/70"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
          <TankCalculator onGoToContact={onGoToContact} />

          {/* Discreet collapsible instructions for easy product/catalog updates */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setShowUpdateGuide((prev) => !prev)}
              aria-expanded={showUpdateGuide}
              className="inline-flex items-center gap-2 text-sm font-medium text-steel-600 hover:text-navy-900 transition-colors"
            >
              <span>How to add products or replace catalog PDFs</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  showUpdateGuide ? 'rotate-180' : ''
                }`}
              />
            </button>

            {showUpdateGuide && (
              <div className="mt-4 p-5 sm:p-6 rounded-lg border border-steel-200 bg-white text-sm text-steel-700 space-y-3 max-w-3xl">
                <p>
                  <strong className="font-semibold text-navy-900">
                    Adding or updating products:
                  </strong>{' '}
                  Save new equipment photos inside{' '}
                  <code className="font-mono text-xs bg-steel-50 px-1.5 py-0.5 rounded border border-steel-200">
                    public/assets/products/
                  </code>{' '}
                  and add or edit entries in{' '}
                  <code className="font-mono text-xs bg-steel-50 px-1.5 py-0.5 rounded border border-steel-200">
                    src/data/products.ts
                  </code>
                  . Set <code className="font-mono text-xs">image: null</code>{' '}
                  for any item that still needs a photo placeholder.
                </p>
                <p>
                  <strong className="font-semibold text-navy-900">
                    Replacing catalog PDFs:
                  </strong>{' '}
                  Drop your finalized PDF files into{' '}
                  <code className="font-mono text-xs bg-steel-50 px-1.5 py-0.5 rounded border border-steel-200">
                    public/catalogs/
                  </code>{' '}
                  and update the matching entries in{' '}
                  <code className="font-mono text-xs bg-steel-50 px-1.5 py-0.5 rounded border border-steel-200">
                    src/data/catalogs.ts
                  </code>{' '}
                  (set <code className="font-mono text-xs">isPlaceholder: false</code>
                  ).
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <PdfViewerModal
        catalog={previewCatalog}
        onClose={() => setPreviewCatalog(null)}
      />

      <ProductDetailModal
        product={detailProduct}
        categoryLabel={
          detailProduct ? CATEGORY_LABEL_MAP[detailProduct.category] : ''
        }
        onClose={() => setDetailProduct(null)}
        onRequestQuote={(catLabel) => onEnquireAbout(catLabel)}
      />
    </div>
  );
}
