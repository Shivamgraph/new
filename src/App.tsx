import * as React from "react";
import {
  HashRouter,
  Routes,
  Route,
  useLocation,
  Link,
} from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { StoreProvider } from "@/lib/store";
import { I18nProvider } from "@/i18n";
import { FloatingActionMenu } from "@/components/fab";
import { Navbar, Footer, MobileBottomNav } from "@/components/layout";
import Home from "@/pages/Home";
import Explore from "@/pages/Explore";
import Search from "@/pages/Search";
import Auth from "@/pages/Auth";
import PostPage from "@/pages/Post";
import Discover from "@/pages/Discover";
import Learn from "@/pages/Learn";
import Account from "@/pages/Account";
import Admin from "@/pages/Admin";
import CompanyPages from "@/pages/CompanyPages";
import LegalPages from "@/pages/LegalPages";
import CreatorPages from "@/pages/CreatorPages";

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <p className="text-7xl font-extrabold gradient-text">404</p>
      <h1 className="mt-3 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted">The knowledge you're looking for isn't here.</p>
      <Link to="/" className="mt-6 inline-block"><span className="btn bg-primary text-white px-4 py-2.5">Back to home</span></Link>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/search" element={<Search />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/register" element={<Auth />} />
          <Route path="/post/:slug" element={<PostPage />} />
          <Route path="/category/:slug" element={<Discover />} />
          <Route path="/creator/:username" element={<Discover />} />
          <Route path="/community/:slug" element={<Discover />} />
          <Route path="/topics/:slug" element={<Discover />} />
          <Route path="/dashboard" element={<Learn />} />
          <Route path="/editor" element={<Learn />} />
          <Route path="/creator/dashboard" element={<Learn />} />
          <Route path="/notifications" element={<Account />} />
          <Route path="/messages" element={<Account />} />
          <Route path="/settings" element={<Account />} />
          <Route path="/premium" element={<Account />} />
          <Route path="/bookmarks" element={<Account />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/users" element={<Admin />} />
          <Route path="/admin/posts" element={<Admin />} />
          <Route path="/admin/reports" element={<Admin />} />
          <Route path="/admin/revenue" element={<Admin />} />
          <Route path="/admin/analytics" element={<Admin />} />
          <Route path="/admin/settings" element={<Admin />} />

          {/* Dedicated Company & Blog Routes */}
          <Route path="/about" element={<CompanyPages />} />
          <Route path="/contact" element={<CompanyPages />} />
          <Route path="/careers" element={<CompanyPages />} />
          <Route path="/blog/*" element={<CompanyPages />} />
          <Route path="/press" element={<CompanyPages />} />

          {/* Dedicated Legal & Privacy Routes */}
          <Route path="/privacy-policy" element={<LegalPages />} />
          <Route path="/terms" element={<LegalPages />} />
          <Route path="/cookie-policy" element={<LegalPages />} />
          <Route path="/content-policy" element={<LegalPages />} />
          <Route path="/disclaimer" element={<LegalPages />} />

          {/* Dedicated Creator & Monetization Routes */}
          <Route path="/become-a-creator" element={<CreatorPages />} />
          <Route path="/earn-money" element={<CreatorPages />} />
          <Route path="/affiliate-program" element={<CreatorPages />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function Shell() {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[500] focus:rounded-btn focus:bg-primary focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-1 pb-20 md:pb-0">
        <AnimatedRoutes />
      </main>
      <Footer />
      <MobileBottomNav />
      <FloatingActionMenu />
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <StoreProvider>
        <HashRouter>
          <ScrollToTop />
          <Shell />
        </HashRouter>
      </StoreProvider>
    </I18nProvider>
  );
}
