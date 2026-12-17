import { GlobalHead } from '../components/layout/GlobalHead';
import { GoogleAnalytics } from '../components/layout/GoogleAnalytics';
import { Navigation } from '../components/layout/Navigation';
import { ScrollToTop } from '../components/layout/ScrollToTop';
import { Footer } from '../components/sections/Footer';
import { BackgroundRenderer } from '../components/ui/BackgroundRenderer';
import { CookieBanner } from '../components/ui/CookieBanner';
import { CookieSettings } from '../components/ui/CookieSettings';
import { AppRoutes } from './routes';

export const AppLayout = () => {
  return (
    <div className="app">
      <GlobalHead />
      <ScrollToTop />
      <GoogleAnalytics />
      <BackgroundRenderer />
      <CookieBanner />
      <CookieSettings />
      <Navigation />
      <AppRoutes />
      <Footer />
    </div>
  );
};
