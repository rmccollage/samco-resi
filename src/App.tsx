import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { Nav } from './components/Nav';
import { RouterProvider, useRouter } from './lib/router';
import { ContactPage } from './pages/ContactPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { LocationPage } from './pages/LocationPage';
import { PricingPage } from './pages/PricingPage';
import { StayPage } from './pages/StayPage';

function AppShell() {
  const { path } = useRouter();

  const renderPage = () => {
    switch (path) {
      case '/stay':
        return <StayPage />;
      case '/pricing':
        return <PricingPage />;
      case '/experiences':
        return <ExperiencesPage />;
      case '/gallery':
        return <GalleryPage />;
      case '/location':
        return <LocationPage />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F6] text-[#7A8A80]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#6F8F7A] focus:px-5 focus:py-3 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.12em] focus:text-white"
      >
        Skip to main content
      </a>

      <Nav />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer />

      <MobileActionBar />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
