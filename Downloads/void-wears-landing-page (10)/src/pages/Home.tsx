import React, { Suspense } from "react";
import { Hero } from "@/src/components/Hero";

const BestSelling = React.lazy(() => import("@/src/components/BestSelling").then(m => ({ default: m.BestSelling })));
const Styling = React.lazy(() => import("@/src/components/Styling").then(m => ({ default: m.Styling })));
const AboutServices = React.lazy(() => import("@/src/components/AboutServices").then(m => ({ default: m.AboutServices })));
const ContactSection = React.lazy(() => import("@/src/components/ContactSection").then(m => ({ default: m.ContactSection })));
const Testimonials = React.lazy(() => import("@/src/components/Testimonials").then(m => ({ default: m.Testimonials })));

export function Home() {
  return (
    <main className="bg-[#0a0a0c] bg-black text-white font-sans overflow-hidden">
      <Hero />
      <Suspense fallback={<div className="h-[50vh] flex items-center justify-center"><div className="w-8 h-8 rounded-full border-t-2 border-r-2 border-[#d95a2b] animate-spin"></div></div>}>
        <BestSelling />
        <AboutServices />
        <Styling />
        <Testimonials />
        <ContactSection />
      </Suspense>
    </main>
  );
}
