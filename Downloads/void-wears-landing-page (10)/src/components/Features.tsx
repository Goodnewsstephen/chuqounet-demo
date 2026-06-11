import { motion } from "motion/react";
import { Check } from "lucide-react";

export function Features() {
  const chooseUs = [
    { title: "Premium Quality", desc: "Carefully selected materials and quality craftsmanship ensure every polo shirt delivers comfort, durability, and a professional finish." },
    { title: "Custom Branding Solutions", desc: "Add company logos, school emblems, team designs, or promotional branding through professional embroidery and customization services." },
    { title: "Comfortable Fit", desc: "Designed for daily wear with breathable fabrics that provide comfort without sacrificing style." },
    { title: "Competitive Pricing", desc: "Affordable solutions for both individual purchases and large-scale bulk orders." }
  ];

  const qualityPoints = [
    "Durable Stitching", "Comfortable Premium Fabrics", "Professional & Modern Appearance", "Long-Lasting Quality", "Custom Branding & Embroidery Options", "Bulk Order Availability", "Reliable Order Fulfillment", "Excellent Customer Support"
  ];

  return (
    <section className="py-16 md:py-20 px-6 md:px-12 bg-[#F3EFE6] text-[#333]">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[#d95a2b] font-mono text-xs tracking-widest uppercase mb-3 block font-semibold">OUR ADVANTAGE</span>
            <div className="inline-block relative mb-8">
              <h2 className="text-2xl md:text-3xl font-heading font-semibold uppercase text-[#d95a2b] tracking-wide mb-2">
                WHY CUSTOMERS CHOOSE CHUQONET GLOBAL SERVICES LIMITED
              </h2>
              <div className="relative h-[2px] bg-[#d95a2b]/40 w-full sm:w-[80%]">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 bg-[#d95a2b] rotate-45" />
              </div>
            </div>
            
            <div className="space-y-5">
              {chooseUs.map((item, i) => (
                <div key={i} className="flex gap-4 group cursor-default">
                  <div className="w-8 h-8 flex-shrink-0 bg-[#F5F2EA] border border-black/5 rounded-sm flex items-center justify-center font-mono text-[10px] text-black/40 group-hover:border-[#d95a2b]/40 group-hover:bg-[#d95a2b]/10 group-hover:text-[#d95a2b] transition-all duration-500 shadow-sm group-hover:shadow-[0_0_20px_rgba(217,90,43,0.1)]">
                    0{i+1}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold font-body tracking-tight mb-1 transition-colors duration-500 text-[#333] group-hover:text-[#d95a2b]">{item.title}</h3>
                    <p className="text-[#555] font-body text-[11px] md:text-sm font-normal leading-relaxed transition-colors duration-500 group-hover:text-[#333]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.98 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="bg-[#F5F2EA] border border-black/5 p-6 md:p-8 rounded-sm relative overflow-hidden group hover:border-[#d95a2b]/20 transition-colors duration-700 mt-6 lg:mt-0"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#d95a2b]/5 cursor-default opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <h2 className="text-[clamp(1.125rem,3vw,1.5rem)] font-heading font-semibold uppercase tracking-wide leading-tight mb-4 relative z-10 text-[#d95a2b]">
              POLO SHIRTS DESIGNED TO LAST
            </h2>
            <p className="text-[#555] font-body text-xs md:text-sm mb-6 font-normal relative z-10 leading-relaxed">
              Every polo shirt is created to provide lasting comfort, durability, and a polished appearance suitable for professional and casual environments.
            </p>
            
            <ul className="space-y-4 relative z-10">
              {qualityPoints.map((point, i) => (
                <li key={i} className="flex items-center gap-3 text-xs md:text-sm font-body font-medium tracking-wide text-[#333]">
                  <div className="w-5 h-5 rounded-full bg-[#d95a2b]/10 flex items-center justify-center text-[#d95a2b] flex-shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
