import { ArrowRight, Mail, SlidersHorizontal } from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { ProcessTimeline } from '../components/ProcessTimeline';
import {
  PRODUCTS,
  type ProductCategoryId,
} from '../data/products';
import {
  INDUSTRIES_SERVED,
  SITE_CONFIG,
  SHOW_CATALOG_PAGE,
  type PageId,
} from '../data/siteConfig';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenCatalogCategory: (category: ProductCategoryId) => void;
  onEnquireAbout: (categoryLabel: string) => void;
  onOpenSpecBuilder: () => void;
}

export function HomePage({
  onNavigate,
  onOpenCatalogCategory,
  onEnquireAbout,
  onOpenSpecBuilder,
}: HomePageProps) {
  const heroTankCad = PRODUCTS.find((p) => p.id === 'agitated-mixing-tank-cad')!;
  const storageShowcase = PRODUCTS.find((p) => p.id === 'polished-vertical-storage-tank')!;
  const furnitureFeature = PRODUCTS.find((p) => p.id === 'multi-tier-equipment-rack')!;
  const pipelinesFeature = PRODUCTS.find((p) => p.id === 'sanitary-process-pipelines')!;
  const homogenizerCad = PRODUCTS.find((p) => p.id === 'batch-homogenizer-unit')!;

  return (
    <div className="bg-white">
      {/* Hero section */}
      <section className="border-b border-steel-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center animate-enter">
              <p className="text-sm font-semibold text-brand-red">
                {SITE_CONFIG.companyName}
              </p>
              <h1 className="mt-4 text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] font-extrabold tracking-tight text-navy-900">
                Custom stainless steel fabrication for hygienic industries
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-steel-600 max-w-xl">
                We design in SolidWorks CAD and fabricate storage and mixing
                tanks, homogenizers, pipelines, and stainless steel furniture
                for pharmaceutical, cosmetics, and related process facilities
                from our workshop in Lagos.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() =>
                    SHOW_CATALOG_PAGE
                      ? onOpenCatalogCategory('all')
                      : onNavigate('contact')
                  }
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-brand-red rounded-md hover:bg-brand-red-dark active:scale-[0.99] transition-all whitespace-nowrap"
                >
                  <span>
                    {SHOW_CATALOG_PAGE ? 'View Catalog' : 'Send an Enquiry'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-navy-900 bg-white border border-navy-900/25 rounded-md hover:bg-steel-50 hover:border-navy-900 active:scale-[0.99] transition-all whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Us</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenSpecBuilder}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-3 min-h-[46px] text-sm font-semibold text-navy-800 hover:text-brand-red transition-colors whitespace-nowrap"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>Spec Builder</span>
                </button>
              </div>

              <div className="mt-10 pt-6 border-t border-steel-200/80 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-steel-500">
                <span>190 Meiran Road, Ijaiye Ojokoro, Lagos</span>
                <span aria-hidden="true">·</span>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="hover:text-navy-900 transition-colors tabular-nums"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-navy-900 transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 animate-enter-delay-1 flex flex-col">
              <button
                type="button"
                onClick={() =>
                  SHOW_CATALOG_PAGE
                    ? onOpenCatalogCategory('tanks')
                    : onEnquireAbout('Storage & Mixing Tanks')
                }
                className="group flex-1 text-left rounded-lg overflow-hidden border border-steel-200 bg-white flex flex-col hover:border-navy-700/40 transition-colors"
                aria-label={
                  SHOW_CATALOG_PAGE
                    ? 'Explore mixing tank CAD drawings in catalog'
                    : 'Request a quote for agitated mixing tanks'
                }
              >
                <MediaFrame
                  src={heroTankCad.image}
                  alt={heroTankCad.imageAlt}
                  aspectClass="aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[380px]"
                  imageFit="contain"
                  category="tanks"
                />
                <div className="px-4 py-3 bg-steel-50 border-t border-steel-200 flex items-center justify-between gap-3 text-xs text-steel-600">
                  <span className="truncate font-semibold text-navy-900">
                    Agitated mixing tank cutaway
                  </span>
                  <span className="whitespace-nowrap shrink-0 text-brand-red font-medium">
                    SolidWorks CAD
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Key product categories — asymmetric bento */}
      <section className="py-16 sm:py-24 bg-steel-50/70 border-b border-steel-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
                Key product lines
              </h2>
              <p className="mt-2.5 text-base text-steel-600 max-w-xl">
                Engineered in 3D CAD and fabricated in Lagos to match your
                process layout, required capacity, and cleaning workflow.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                SHOW_CATALOG_PAGE
                  ? onOpenCatalogCategory('all')
                  : onOpenSpecBuilder()
              }
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red hover:text-brand-red-dark transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              <span>
                {SHOW_CATALOG_PAGE
                  ? 'Browse full catalog'
                  : 'Custom Spec Builder'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Primary feature card: Finished Storage & Mixing Tanks */}
            <article className="md:col-span-7 group bg-white rounded-lg border border-steel-200 overflow-hidden flex flex-col">
              <MediaFrame
                src={storageShowcase.image}
                alt={storageShowcase.imageAlt}
                aspectClass="aspect-[16/10]"
                imageFit="contain"
                category="tanks"
                className="border-b border-steel-100"
              />
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <p className="text-xs text-steel-500">
                    Storage &amp; Mixing Tanks · Any size &amp; material grade
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-navy-900">
                    Vertical, horizontal, mobile, and jacketed vessels
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel-600 max-w-lg">
                    Custom holding tanks, castor-mounted agitated mixing
                    vessels, and sloped-bottom hoppers fabricated in any
                    capacity, dimension, and material grade requested by the client.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    SHOW_CATALOG_PAGE
                      ? onOpenCatalogCategory('tanks')
                      : onEnquireAbout('Storage & Mixing Tanks')
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red hover:text-brand-red-dark transition-colors self-start whitespace-nowrap"
                >
                  <span>
                    {SHOW_CATALOG_PAGE ? 'View tanks' : 'Request a quote'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>

            {/* Secondary card: Homogenizers CAD */}
            <article className="md:col-span-5 group bg-white rounded-lg border border-steel-200 overflow-hidden flex flex-col">
              <MediaFrame
                src={homogenizerCad.image}
                alt={homogenizerCad.imageAlt}
                aspectClass="aspect-[4/3]"
                imageFit="contain"
                category="homogenizers"
                className="border-b border-steel-100"
              />
              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <p className="text-xs text-steel-500">
                    Homogenizers · SolidWorks CAD
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-navy-900">
                    Batch high-shear homogenizer assemblies
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel-600">
                    Guided drive shafts, bolted mounting flanges, and slotted
                    rotor-stator workheads built for creams, lotions, and emulsions.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    SHOW_CATALOG_PAGE
                      ? onOpenCatalogCategory('homogenizers')
                      : onEnquireAbout('Homogenizers')
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red hover:text-brand-red-dark transition-colors self-start whitespace-nowrap"
                >
                  <span>
                    {SHOW_CATALOG_PAGE ? 'View homogenizers' : 'Request a quote'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>

            {/* Secondary card: Stainless Furniture */}
            <article className="md:col-span-5 group bg-white rounded-lg border border-steel-200 overflow-hidden flex flex-col">
              <MediaFrame
                src={furnitureFeature.image}
                alt={furnitureFeature.imageAlt}
                aspectClass="aspect-[4/3]"
                imageFit="cover"
                cropBottomWatermark
                category="furniture"
              />
              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <p className="text-xs text-steel-500">
                    Stainless Furniture · Workshop photo
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-navy-900">
                    Racks, work tables, and facility frames
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel-600">
                    Multi-tier shelving frames, hygienic workbenches, and
                    equipment stands sized for cleanrooms and packaging zones.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    SHOW_CATALOG_PAGE
                      ? onOpenCatalogCategory('furniture')
                      : onEnquireAbout('Stainless Furniture')
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red hover:text-brand-red-dark transition-colors self-start whitespace-nowrap"
                >
                  <span>
                    {SHOW_CATALOG_PAGE ? 'View furniture' : 'Request a quote'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>

            {/* Secondary card: Pipelines & Hoods */}
            <article className="md:col-span-7 group bg-white rounded-lg border border-steel-200 overflow-hidden flex flex-col">
              <MediaFrame
                src={pipelinesFeature.image}
                alt={pipelinesFeature.imageAlt}
                aspectClass="aspect-[16/10]"
                imageFit="cover"
                category="pipelines"
              />
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <p className="text-xs text-steel-500">
                    Pipelines &amp; Hoods · Reference photo
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-navy-900">
                    Sanitary process pipelines and extraction hoods
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel-600 max-w-lg">
                    Transfer piping runs, multi-tube manifolds, custom exhaust
                    canopies, and ducting fabricated to integrate cleanly with
                    existing vessels and plant equipment.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    SHOW_CATALOG_PAGE
                      ? onOpenCatalogCategory('pipelines')
                      : onEnquireAbout('Pipelines & Hoods')
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red hover:text-brand-red-dark transition-colors self-start whitespace-nowrap"
                >
                  <span>
                    {SHOW_CATALOG_PAGE
                      ? 'View pipelines & hoods'
                      : 'Request a quote'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Industries served */}
      <section className="py-16 sm:py-24 bg-white border-b border-steel-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
              Industries served
            </h2>
            <p className="mt-3 text-base text-steel-600">
              Our fabrication work supports facilities that depend on cleanable
              surfaces, corrosion resistance, and dependable custom fit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-steel-200">
            {INDUSTRIES_SERVED.map((industry, index) => (
              <div
                key={industry.name}
                className={`py-8 md:py-10 border-b border-steel-200 ${
                  index % 2 === 0 ? 'md:pr-10' : 'md:pl-10 md:border-l'
                }`}
              >
                <p className="font-mono text-xs font-medium text-brand-red tabular-nums">
                  0{index + 1}
                </p>
                <h3 className="mt-2.5 text-xl font-bold text-navy-900">
                  {industry.name}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-steel-600 max-w-md">
                  {industry.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Fabrication Process Timeline */}
      <section className="py-16 sm:py-24 bg-steel-50/70 border-b border-steel-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
                How custom orders work
              </h2>
              <p className="mt-2.5 text-base text-steel-600">
                Select any step below to see what we need from you and what you
                receive at each stage.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenSpecBuilder}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red hover:text-brand-red-dark transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              <span>Start a custom spec</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <ProcessTimeline />
        </div>
      </section>

      {/* Deep navy workshop & enquiry CTA band */}
      <section className="bg-navy-900 text-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="group rounded-lg overflow-hidden border border-white/15">
                <MediaFrame
                  src="/assets/aistudio/5d2c6a6f-a34e-4449-8f11-f3a67d58b071_e9748608.jpeg"
                  alt="Technician welding a large vertical vessel on site"
                  aspectClass="aspect-[4/3]"
                  cropBottomWatermark
                  category="tanks"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Need custom stainless steel equipment built to your drawings?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300 max-w-xl">
                Share your required dimensions, capacity, or site layout with
                our team at 190 Meiran Road, Ijaiye Ojokoro, Lagos. We review
                each request directly and reply by email or phone.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-brand-red rounded-md hover:bg-brand-red-dark active:scale-[0.99] transition-all whitespace-nowrap"
                >
                  <span>Send an Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center justify-center px-6 py-3 min-h-[46px] text-sm font-semibold text-white border border-white/30 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  About Our Workshop
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
