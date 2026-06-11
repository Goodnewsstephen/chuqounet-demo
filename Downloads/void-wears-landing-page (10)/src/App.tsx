/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "@/src/components/Navbar";
import { Footer } from "@/src/components/Footer";
import { ScrollToTop } from "@/src/components/ScrollToTop";
import { ScrollProgress } from "@/src/components/ScrollProgress";
import { BackgroundEffects } from "@/src/components/BackgroundEffects";

const Home = React.lazy(() => import("@/src/pages/Home").then(m => ({ default: m.Home })));
const Contact = React.lazy(() => import("@/src/pages/Contact").then(m => ({ default: m.Contact })));
const Collections = React.lazy(() => import("@/src/pages/Collections").then(m => ({ default: m.Collections })));
const About = React.lazy(() => import("@/src/pages/About").then(m => ({ default: m.About })));

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <ScrollProgress />
      <div className="bg-[#0d0d0d] text-white min-h-screen relative font-sans selection:bg-[#d95a2b] selection:text-white">
        <BackgroundEffects />
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <div className="flex-grow">
            <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-20"><div className="w-8 h-8 rounded-full border-t-2 border-r-2 border-[#d95a2b] animate-spin"></div></div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/collections" element={<Collections />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </Suspense>
          </div>
          <Footer />
        </div>
      </div>
    </Router>
  );
}
