import { motion } from "motion/react";
import blackPolo from "../assets/images/black_polo_1780672910482.png";

const collections = [
  {
    title: "White Polo Shirts",
    desc: "Clean, versatile, and ideal for branding, events, corporate uniforms, and educational institutions.",
  },
  {
    title: "Navy Blue Polo Shirts",
    desc: "A popular professional option offering a smart appearance and long-lasting style.",
  },
  {
    title: "Grey Polo Shirts",
    desc: "Modern and comfortable polo shirts that provide a balanced look for work and casual settings.",
  },
  {
    title: "Custom Branded Polo Shirts",
    desc: "Add your company logo, school emblem, or team branding with our professional customization services.",
  }
];

export function FeaturedCollection() {
  return (
    <section className="py-16 md:py-20 px-6 md:px-12 bg-[#F3EFE6] text-[#333]">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <span className="text-[#d95a2b] font-mono text-xs tracking-widest uppercase mb-2 block font-semibold">FEATURED COLLECTIONS</span>
            <div className="inline-block relative">
              <h2 className="text-2xl md:text-3xl font-heading font-semibold uppercase text-[#d95a2b] tracking-wide mb-1">
                DISCOVER OUR POLO SHIRT COLLECTIONS
              </h2>
              <div className="relative h-[2px] bg-[#d95a2b]/40 w-full">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 bg-[#d95a2b] rotate-45" />
              </div>
            </div>
          </div>
          <button className="text-xs md:text-sm font-semibold uppercase tracking-widest border-b border-[#333]/30 pb-1 hover:border-[#333] transition-colors font-body text-[#333]">
            VIEW ALL COLORS
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="group relative bg-[#F5F2EA] border border-black/5 rounded-sm overflow-hidden min-h-[400px] flex flex-col justify-end p-5 md:p-6"
          >
            <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-[#EAE6DF] to-transparent z-10" />
            <img 
              loading="lazy"
              src={blackPolo} 
              alt="Black Polo Shirt" 
              className="absolute inset-0 w-full h-full object-contain p-8 group-hover:scale-105 group-hover:brightness-110 transition-all duration-700 ease-out z-0 mix-blend-multiply" 
            />
            <div className="relative z-20">
              <h3 className="text-lg md:text-xl font-heading font-semibold mb-2 text-[#333]">Black Polo Shirts</h3>
              <p className="text-[#555] font-body text-xs md:text-sm max-w-md font-normal leading-relaxed mb-4">
                A timeless and professional choice suitable for corporate wear, team apparel, school uniforms, and casual everyday use.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {collections.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.15 }}
                className="bg-[#F5F2EA] p-5 rounded-sm hover:-translate-y-1 hover:bg-[#FDFCF8] transition-all duration-500 border border-black/5 hover:border-[#d95a2b]/30 hover:shadow-[0_10px_30px_-10px_rgba(217,90,43,0.15)] flex flex-col justify-between group"
              >
                <div>
                  <h3 className="text-base md:text-lg font-heading font-semibold mb-2 text-[#444] transition-colors">{item.title}</h3>
                  <p className="text-[#666] text-[11px] md:text-sm font-body font-normal leading-relaxed transition-colors">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
