import { useEffect, useState } from 'react';
import { NAV_ITEMS, PageId, ServiceCategoryId } from './data/brand';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { GalleryTestimonialsPage } from './pages/GalleryTestimonialsPage';
import { BookingContactPage } from './pages/BookingContactPage';

function resolvePageFromLocation(): PageId {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  if (pathname === '/' || pathname === '/inicio') {
    return 'inicio';
  }
  const matchByPath = NAV_ITEMS.find((item) => item.path === pathname);
  if (matchByPath) {
    return matchByPath.id;
  }

  const hash = window.location.hash.replace('#', '') as PageId;
  const matchByHash = NAV_ITEMS.find((item) => item.id === hash);
  return matchByHash ? matchByHash.id : 'inicio';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(resolvePageFromLocation);
  const [serviceFilter, setServiceFilter] = useState<ServiceCategoryId | 'all'>('all');

  useEffect(() => {
    const meta = NAV_ITEMS.find((item) => item.id === activePage);
    if (meta) {
      document.title = meta.metaTitle;
    }
  }, [activePage]);

  useEffect(() => {
    const handleRouteChange = () => {
      setActivePage(resolvePageFromLocation());
    };
    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
    };
  }, []);

  const handleNavigate = (page: PageId, category?: ServiceCategoryId) => {
    setActivePage(page);
    if (page === 'servicios') {
      setServiceFilter(category ?? 'all');
    } else {
      setServiceFilter('all');
    }

    const targetItem = NAV_ITEMS.find((item) => item.id === page);
    if (targetItem && window.location.pathname !== targetItem.path) {
      window.history.pushState({ page }, '', targetItem.path);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7EFE7] text-[#49352E] overflow-x-clip">
      <Navbar activePage={activePage} onNavigate={(page) => handleNavigate(page)} />

      <main className="flex-1">
        {activePage === 'inicio' && <HomePage onNavigate={handleNavigate} />}
        {activePage === 'servicios' && (
          <ServicesPage
            initialCategory={serviceFilter}
            onNavigate={(page) => handleNavigate(page)}
          />
        )}
        {activePage === 'experiencia' && (
          <ExperiencePage onNavigate={(page) => handleNavigate(page)} />
        )}
        {activePage === 'galeria' && <GalleryTestimonialsPage />}
        {activePage === 'reservas' && <BookingContactPage />}
      </main>

      <Footer onNavigate={(page) => handleNavigate(page)} />
      <FloatingWhatsApp />
    </div>
  );
}
