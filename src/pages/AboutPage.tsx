import { ArrowRight } from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { WORKSHOP_PHOTOS } from '../data/products';
import {
  CAPABILITIES,
  QUALITY_PRACTICES,
  SITE_CONFIG,
  SHOW_CATALOG_PAGE,
  type PageId,
} from '../data/siteConfig';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-white">
      {/* Intro */}
      <section className="border-b border-steel-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 animate-enter">
              <p className="text-sm font-semibold text-brand-red">
                About {SITE_CONFIG.companyName}
              </p>
              <h1 className="mt-3 text-[clamp(2rem,4vw,3.1rem)] leading-[1.1] font-extrabold tracking-tight text-navy-900">
                Practical stainless steel engineering for clean production spaces
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-steel-600 max-w-2xl">
                Yiskab Distinctive Nigeria Limited is a custom stainless steel
                fabrication company based in Ijaiye Ojokoro, Lagos. We design
                and build hygienic equipment for pharmaceutical, cosmetics, food
                and beverage, and related manufacturing operations.
              </p>
              <p className="mt-4 text-base leading-relaxed text-steel-600 max-w-2xl">
                Rather than restricting customers to rigid off-the-shelf sizes,
                we fabricate tanks, homogenizer assemblies, pipelines, exhaust
                hoods, and stainless steel furniture to fit actual floorplans,
                handling procedures, and site requirements.
              </p>
            </div>

            <div className="lg:col-span-5 animate-enter-delay-1">
              <div className="rounded-lg border border-steel-200 bg-steel-50 p-6 sm:p-7 space-y-5">
                <div>
                  <h2 className="text-base font-bold text-navy-900">
                    Workshop Location
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-steel-600">
                    {SITE_CONFIG.fullAddress}
                  </p>
                </div>
                <div className="pt-4 border-t border-steel-200">
                  <h2 className="text-base font-bold text-navy-900">
                    Core Focus
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-steel-600">
                    Storage and mixing tanks · Homogenizers · Sanitary pipelines
                    and hoods · Stainless steel furniture · On-site welding
                  </p>
                </div>
                <div className="pt-4 border-t border-steel-200">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(SHOW_CATALOG_PAGE ? 'catalog' : 'contact')
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red hover:text-brand-red-dark transition-colors whitespace-nowrap"
                  >
                    <span>
                      {SHOW_CATALOG_PAGE
                        ? 'Explore our product catalog'
                        : 'Send an enquiry'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 sm:py-24 bg-steel-50/70 border-b border-steel-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
              Fabrication capabilities
            </h2>
            <p className="mt-2.5 text-base text-steel-600">
              From single custom racks to large holding vessels and on-site
              welding support.
            </p>
          </div>

          <div className="divide-y divide-steel-200 border-y border-steel-200 bg-white rounded-lg overflow-hidden">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.index}
                className="p-6 sm:px-8 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <div className="md:col-span-5 flex items-baseline gap-3">
                  <span className="font-mono text-xs font-medium text-brand-red tabular-nums shrink-0">
                    {cap.index}.
                  </span>
                  <h3 className="text-lg font-bold text-navy-900">
                    {cap.title}
                  </h3>
                </div>
                <p className="md:col-span-7 text-sm sm:text-[15px] leading-relaxed text-steel-600">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality approach */}
      <section className="py-16 sm:py-24 bg-white border-b border-steel-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
              Quality standards &amp; workmanship
            </h2>
            <p className="mt-2.5 text-base text-steel-600">
              Every project is built around practical hygiene, clean fit-up, and
              clear communication with the customer&apos;s technical team.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
            {QUALITY_PRACTICES.map((item) => (
              <div
                key={item.title}
                className="pt-5 border-t border-steel-200"
              >
                <h3 className="text-lg font-bold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-steel-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Process */}
      <section className="py-16 sm:py-24 bg-steel-50/70 border-b border-steel-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
              Our fabrication workflow
            </h2>
            <p className="mt-2.5 text-base text-steel-600">
              A direct process from your initial sketch to handover.
            </p>
          </div>
          <ProcessTimeline />
        </div>
      </section>

      {/* Workshop photos */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
                Inside our fabrication work
              </h2>
              <p className="mt-2 text-base text-steel-600">
                Recent photos from our workshop yard and on-site vessel welding.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red hover:text-brand-red-dark transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              <span>Discuss a project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WORKSHOP_PHOTOS.map((photo) => (
              <figure
                key={photo.id}
                className="group bg-white rounded-lg border border-steel-200 overflow-hidden"
              >
                <MediaFrame
                  src={photo.src}
                  alt={photo.alt}
                  aspectClass="aspect-[4/3]"
                  cropBottomWatermark
                  category="tanks"
                />
                <figcaption className="px-4 py-3 text-sm text-steel-700 border-t border-steel-100">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
