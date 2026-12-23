import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG, SHOW_CATALOG_PAGE, type PageId } from '../data/siteConfig';
import { YiskabLogo } from './YiskabLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, page: PageId) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="bg-navy-950 text-slate-300 border-t-[3px] border-brand-red">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              onClick={(e) => handleLink(e, 'home')}
              className="inline-flex flex-col items-start gap-2.5 group"
            >
              <YiskabLogo variant="dark" className="h-9 w-auto group-hover:opacity-90 transition-opacity" />
              <span className="font-display text-sm font-semibold tracking-tight text-white">
                {SITE_CONFIG.companyName}
              </span>
            </a>
            <p className="text-sm leading-relaxed text-slate-300/90 max-w-sm">
              Custom stainless steel fabrication of hygienic storage and mixing
              tanks, homogenizers, pipelines, and cleanroom furniture for
              pharmaceutical, cosmetics, and related industries.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#home"
                  onClick={(e) => handleLink(e, 'home')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleLink(e, 'about')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              {SHOW_CATALOG_PAGE && (
                <li>
                  <a
                    href="#catalog"
                    onClick={(e) => handleLink(e, 'catalog')}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    Products &amp; Catalog
                  </a>
                </li>
              )}
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleLink(e, 'contact')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-white">Contact Details</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-start gap-2.5 text-slate-300 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-slate-400" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-start gap-2.5 text-slate-300 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-slate-400" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-slate-400" />
                <span>{SITE_CONFIG.fullAddress}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {year} {SITE_CONFIG.companyName}. All rights reserved.
          </p>
          <p>190 Meiran Road, Ijaiye Ojokoro, Lagos</p>
        </div>
      </div>
    </footer>
  );
}
