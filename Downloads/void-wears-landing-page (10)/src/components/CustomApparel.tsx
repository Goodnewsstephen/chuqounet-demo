import { motion } from "motion/react";

export function CustomApparel() {
  const provisions = [
    "High-Quality Printing",
    "Premium Fabric Options",
    "Modern Shirt Styles",
    "Durable Custom Designs",
    "Unique Branding Solutions"
  ];

  return (
    <section className="py-16 md:py-20 px-6 md:px-12 bg-[#F3EFE6] text-[#333]">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 lg:gap-12 items-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1"
        >
          <span className="text-[#d95a2b] font-mono text-xs tracking-widest uppercase mb-3 block font-semibold">Custom Lab</span>
          
          <div className="inline-block relative mb-4">
            <h2 className="text-2xl md:text-3xl font-heading font-semibold uppercase text-[#d95a2b] tracking-wide mb-2">
              Create Your Own Custom Shirts
            </h2>
            <div className="relative h-[2px] bg-[#d95a2b]/40 w-full sm:w-[80%] max-w-[300px]">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 bg-[#d95a2b] rotate-45" />
            </div>
          </div>
          
          <p className="text-[#555] font-body text-sm md:text-base font-normal leading-relaxed mb-6 max-w-lg">
            Looking for personalized fashion? Void Wears offers premium custom t-shirts designed for brands, creators, businesses, events, and individuals.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {provisions.map((prov, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-[#d95a2b] rounded-full shadow-[0_0_8px_rgba(217,90,43,0.5)]" />
                <span className="text-xs md:text-sm font-semibold font-body tracking-wide text-[#333]">{prov}</span>
              </div>
            ))}
          </div>

          <button className="px-6 py-3 bg-[#FACC15] text-white font-semibold font-body tracking-widest text-xs hover:bg-[#EAB308] hover:shadow-[0_0_15px_rgba(250,204,21,0.5)] transition-all duration-300 rounded-full">
            Start Custom Order
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="flex-1 w-full"
        >
          <div className="aspect-square w-full max-w-md mx-auto md:max-w-full bg-[#F5F2EA] border border-black/5 p-6 md:p-8 flex items-center justify-center relative overflow-hidden group hover:border-[#d95a2b]/30 transition-all duration-700 hover:shadow-[0_10px_40px_-20px_rgba(217,90,43,0.1)]">
            <div className="absolute inset-0 bg-[#d95a2b]/5 flex flex-col items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="font-heading font-bold text-4xl md:text-5xl text-[#d95a2b]/10 uppercase tracking-tighter mix-blend-multiply border-b border-[#d95a2b]/10 pb-1 mb-1">CUSTOM</span>
              <span className="font-heading font-bold text-4xl md:text-5xl text-[#d95a2b]/10 uppercase tracking-tighter mix-blend-multiply">APPAREL</span>
            </div>
            {/* Visual placeholder for custom tee graphic */}
            <div className="w-full max-w-sm aspect-[3/4] border border-black/10 flex items-center justify-center relative z-10 bg-white shadow-sm">
              <span className="font-mono text-xs uppercase tracking-widest text-black/40">Your Design Here</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
