import { useEffect, useState } from 'react';
import { EnquiryFloatingBar } from './components/EnquiryFloatingBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MobileActionBar } from './components/MobileActionBar';
import { SpecBuilderModal } from './components/SpecBuilderModal';
import { EnquiryListProvider } from './context/EnquiryListContext';
import type { ProductCategoryId } from './data/products';
import { SITE_CONFIG, type PageId } from './data/siteConfig';
import { AboutPage } from './pages/AboutPage';
import { CatalogPage } from './pages/CatalogPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';

function parseHashPage(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'about' || hash === 'catalog' || hash === 'contact' || hash === 'home') {
    return hash;
  }
  return 'home';
}

function updateSeoTags(page: PageId) {
  const meta = SITE_CONFIG.pageMeta[page];
  document.title = meta.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };

  setMeta('meta[name="description"]', meta.description);
  setMeta('meta[property="og:title"]', meta.title);
  setMeta('meta[property="og:description"]', meta.description);
  setMeta('meta[name="twitter:title"]', meta.title);
  setMeta('meta[name="twitter:description"]', meta.description);
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? parseHashPage() : 'home'
  );
  const [catalogCategory, setCatalogCategory] =
    useState<ProductCategoryId>('all');
  const [enquiryCategory, setEnquiryCategory] = useState<string | undefined>(
    undefined
  );
  const [specBuilderOpen, setSpecBuilderOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(parseHashPage());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    updateSeoTags(activePage);
  }, [activePage]);

  const navigate = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = `#${page}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCatalogCategory = (category: ProductCategoryId) => {
    setCatalogCategory(category);
    navigate('catalog');
  };

  const enquireAbout = (categoryLabel: string) => {
    setEnquiryCategory(categoryLabel);
    navigate('contact');
  };

  return (
    <EnquiryListProvider>
      <div className="min-h-screen flex flex-col bg-white text-slate-900 pb-12 md:pb-0">
        <Header activePage={activePage} onNavigate={navigate} />

        <main className="flex-1">
          {activePage === 'home' && (
            <HomePage
              onNavigate={navigate}
              onOpenCatalogCategory={openCatalogCategory}
              onOpenSpecBuilder={() => setSpecBuilderOpen(true)}
            />
          )}
          {activePage === 'about' && <AboutPage onNavigate={navigate} />}
          {activePage === 'catalog' && (
            <CatalogPage
              selectedCategory={catalogCategory}
              onCategoryChange={setCatalogCategory}
              onEnquireAbout={enquireAbout}
              onGoToContact={() => navigate('contact')}
              onOpenSpecBuilder={() => setSpecBuilderOpen(true)}
            />
          )}
          {activePage === 'contact' && (
            <ContactPage
              initialCategory={enquiryCategory}
              onOpenSpecBuilder={() => setSpecBuilderOpen(true)}
            />
          )}
        </main>

        <Footer onNavigate={navigate} />

        <EnquiryFloatingBar
          activePage={activePage}
          onReviewEnquiry={() => navigate('contact')}
        />
        <MobileActionBar onOpenContact={() => navigate('contact')} />

        <SpecBuilderModal
          open={specBuilderOpen}
          onClose={() => setSpecBuilderOpen(false)}
          onSubmitToContact={enquireAbout}
        />
      </div>
    </EnquiryListProvider>
  );
}
