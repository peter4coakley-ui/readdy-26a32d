import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import NewsletterSignup from "./NewsletterSignup";
import ScrollProgress from "./ScrollProgress";
import ScrollToTop from "./ScrollToTop";
import StickyCall from "./StickyCall";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-white text-body">
      <ScrollToTop />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">{children}</main>
      <NewsletterSignup />
      <Footer />
      <div className="h-14 md:hidden" aria-hidden="true"></div>
      <StickyCall />
    </div>
  );
}