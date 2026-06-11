import { motion } from "motion/react";
import { ShieldCheck, Award } from "lucide-react";

import imgStack from "../assets/images/folded_tshirts_stack_1780116986479.png";
import customImg from "../assets/images/custom_polo_1780672954473.png";
import heroImg from "../assets/images/hero_polo_1780672881069.png";

export function AboutServices() {
  const customEasing = [0.16, 1, 0.3, 1];

  return (
    <section className="py-20 md:py-32 px-6 md:px-12 bg-[#050505] relative z-10">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 lg:items-stretch items-center">
        
        {/* Left Side: Image Gallery Grid */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: customEasing }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full h-full min-h-[400px] lg:min-h-0 py-4 lg:py-0"
        >
          {/* First column (Tall featured image on the left) */}
          <div className="w-full min-h-[300px] md:min-h-0 md:h-full rounded-2xl md:rounded-3xl overflow-hidden bg-[#111] shadow-2xl relative group">
            <img 
              loading="lazy"
              src={heroImg} 
              alt="About Us Hero Style" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
            />
            <div className="absolute inset-0 ring-1 ring-white/10 rounded-2xl md:rounded-3xl pointer-events-none" />
          </div>
          
          {/* Second column (Stacked images on the right) */}
          <div className="flex flex-col gap-4 md:gap-6 w-full md:h-full">
            <div className="w-full min-h-[250px] md:min-h-0 md:h-1/2 flex-1 rounded-2xl md:rounded-3xl overflow-hidden bg-[#111] shadow-2xl relative group">
              <img 
                loading="lazy"
                src={imgStack} 
                alt="Stacked T-Shirts" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
              />
              <div className="absolute inset-0 ring-1 ring-white/10 rounded-2xl md:rounded-3xl pointer-events-none" />
            </div>
            <div className="w-full min-h-[250px] md:min-h-0 md:h-1/2 flex-1 rounded-2xl md:rounded-3xl overflow-hidden bg-[#111] shadow-2xl relative group">
              <img 
                loading="lazy"
                src={customImg} 
                alt="Custom Polo Shirts" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
              />
              <div className="absolute inset-0 ring-1 ring-white/10 rounded-2xl md:rounded-3xl pointer-events-none" />
            </div>
          </div>
        </motion.div>

        {/* Right Side: Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: customEasing, delay: 0.2 }}
          className="flex flex-col justify-center h-full"
        >
          <span className="text-[#d95a2b] font-display text-xs md:text-sm font-bold uppercase mb-4 tracking-wider">
            About Us
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold leading-[1.1] mb-6">
            Your Trusted Partner for Premium Polo Shirts
          </h2>
          <p className="text-white/70 text-sm leading-relaxed mb-10 font-light">
            Chuqonet Global Services Limited provides high-quality polo shirts for businesses, schools, sports teams, organizations, and individuals. We combine premium materials, custom branding options, and competitive pricing to deliver polo shirts that look professional and last longer.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {/* Feature 1 */}
            <div className="flex flex-col group">
              <ShieldCheck className="w-8 h-8 text-[#d95a2b] mb-4 group-hover:scale-110 transition-transform duration-500 ease-out" strokeWidth={1.5} />
              <h3 className="text-lg font-bold font-display mb-2">Guaranteed Results</h3>
              <p className="text-white/60 text-xs font-light leading-relaxed">
                Premium polo shirts delivered with quality, comfort, and durability you can trust.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col group">
              <Award className="w-8 h-8 text-[#d95a2b] mb-4 group-hover:scale-110 transition-transform duration-500 ease-out" strokeWidth={1.5} />
              <h3 className="text-lg font-bold font-display mb-2">Quality Services</h3>
              <p className="text-white/60 text-xs font-light leading-relaxed">
                Professional support, custom branding, and reliable service from order to delivery.
              </p>
            </div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
