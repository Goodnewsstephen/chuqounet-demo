import { motion } from "motion/react";
import { About as AboutSection } from "@/src/components/About";
import { Features } from "@/src/components/Features";
import { Testimonials } from "@/src/components/Testimonials";
import { FAQ } from "@/src/components/FAQ";
import heroPoloImg from "../assets/images/hero_polo_1780672881069.png";

export function About() {
  const customEasing = [0.16, 1, 0.3, 1];

  return (
    <main className="bg-[#050505] text-white min-h-screen pt-[80px] overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full max-w-7xl mx-auto flex flex-col items-center justify-center mb-16 md:mb-12 mt-4 text-center border border-white/5 rounded-2xl overflow-hidden py-16 px-4 bg-[#111]/30 flex-shrink-0">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroPoloImg}
            alt="About Us Hero" 
            className="w-full h-full object-cover opacity-30 object-top" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-[#050505]/20" />
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: customEasing }}
            className="font-orbitron font-bold text-[clamp(2.5rem,8vw,5.5rem)] tracking-[0.08em] leading-[1.1] uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] mb-6"
          >
            Our <span className="text-[#d95a2b] drop-shadow-[0_0_20px_rgba(217,90,43,0.4)]">Story</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: customEasing, delay: 0.2 }}
            className="max-w-4xl text-white/70 text-base md:text-lg font-light leading-relaxed mb-0"
          >
            At Chuqonet Global Services Limited, we are committed to supplying premium-quality polo shirts that combine comfort, durability, and professional style. From corporate apparel and school uniforms to sports teams and promotional wear, we help individuals and organizations find the perfect polo shirts for every occasion.
          </motion.p>
        </div>
      </section>

      <AboutSection />
      
      {/* Vision / Mission */}
      <section className="relative max-w-5xl mx-auto py-16 px-6 md:px-12">
         <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, ease: customEasing }}
            className="w-full bg-[#111]/50 border border-white/5 p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 group hover:border-[#d95a2b]/30 hover:shadow-[0_10px_30px_-10px_rgba(217,90,43,0.1)] transition-all duration-700 rounded-sm"
          >
             <div className="flex-1">
                <h3 className="font-orbitron text-2xl md:text-3xl font-bold uppercase mb-4 tracking-widest text-[#d95a2b]">Our Mission</h3>
                <p className="text-white/70 leading-relaxed font-light mb-4">
                  Our mission is to provide customers with premium polo shirts that deliver exceptional comfort, professional appearance, and long-lasting quality while offering outstanding customer service and dependable delivery.
                </p>
                <p className="text-white/70 leading-relaxed font-light mb-4">
                  We work closely with every customer to ensure their apparel needs are met through quality products, competitive pricing, and customization options that bring their brand or vision to life.
                </p>
                <p className="text-white/70 leading-relaxed font-light">
                  Through reliability, quality craftsmanship, and customer-focused service, we aim to become the preferred supplier of polo shirts for businesses, schools, sports teams, organizations, and individuals.
                </p>
             </div>
             <div className="flex-1 w-full h-[300px] border border-white/10 bg-[#0a0a0a] overflow-hidden relative group">
                <img 
                  src={heroPoloImg}
                  alt="Mission"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
                />
             </div>
          </motion.div>
      </section>

      <Features />
      
      <FAQ />

      <Testimonials />
    </main>
  );
}
