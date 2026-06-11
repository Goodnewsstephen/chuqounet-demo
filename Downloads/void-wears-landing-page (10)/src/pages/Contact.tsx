import { motion } from "motion/react";
import { ContactSection } from "@/src/components/ContactSection";
import { Link } from "react-router-dom";
import navyPoloImg from "../assets/images/navy_polo_1780672924562.png";

export function Contact() {
  const customEasing = [0.16, 1, 0.3, 1];

  return (
    <main className="bg-[#050505] text-white min-h-screen pt-[80px] px-4 overflow-hidden flex flex-col justify-center">
      {/* Hero Section */}
      <section className="relative w-full max-w-7xl mx-auto flex flex-col items-center justify-center mb-8 md:mb-12 mt-4 text-center border border-white/5 rounded-2xl overflow-hidden py-12 px-4 bg-[#111]/30 flex-shrink-0">
        <div className="absolute inset-0 z-0">
          <img 
            src={navyPoloImg}
            alt="Polo Shirts Hero" 
            className="w-full h-full object-cover opacity-30 object-top" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-[#050505]/20" />
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: customEasing }}
            className="font-orbitron font-bold text-[clamp(2rem,6vw,4rem)] tracking-[0.08em] leading-[1.1] uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] mb-4"
          >
            Let's Talk <span className="text-[#d95a2b] drop-shadow-[0_0_20px_rgba(217,90,43,0.4)]">Polo Shirts</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: customEasing, delay: 0.2 }}
            className="max-w-2xl text-white/80 text-base md:text-lg font-light leading-relaxed"
          >
            Have questions about our polo shirts, bulk orders, custom branding, school uniforms, corporate wear, or team apparel? Our team is ready to help you find the perfect solution.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <ContactSection />

      {/* Footer CTA */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: customEasing }}
        className="w-full bg-[#F3EFE6] text-[#333] py-16 px-4 text-center border-t border-black/10"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="font-heading font-semibold text-[clamp(2.5rem,5vw,4rem)] uppercase mb-6 text-[#d95a2b]">Find Your Perfect Polo Shirt</h2>
          <p className="text-[#555] font-body text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10 font-normal">
            Premium-quality polo shirts designed for businesses, schools, sports teams, organizations, and individuals. Enjoy stylish designs, lasting comfort, custom branding options, and competitive pricing backed by exceptional customer service.
          </p>
          <a href="https://wa.me/2347038174666?text=Hello,%20I%20would%20like%20to%20inquire%20about%20your%20polo%20shirts%20and%20request%20pricing%20information.%20Please%20assist%20me%20with%20the%20available%20options.%20Thank%20you." target="_blank" rel="noopener noreferrer">
            <motion.button 
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 1, ease: "easeInOut", repeat: Infinity, repeatDelay: 7 }}
              whileHover={{ scale: 1.05 }}
              className="w-full sm:w-auto px-10 py-4 bg-[#25D366] text-white font-body font-semibold uppercase tracking-widest text-[11px] hover:shadow-[0_0_25px_rgba(37,211,102,0.4)] hover:bg-[#128C7E] transition-colors shadow-md rounded-full flex items-center justify-center gap-2 mx-auto"
            >
              CHAT ON WHATSAPP
            </motion.button>
          </a>
        </div>
      </motion.section>
    </main>
  );
}
