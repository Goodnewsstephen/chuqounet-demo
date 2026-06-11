import { motion } from "motion/react";
import poloImage from "../assets/images/black_polo_1780672910482.png";

export function About() {
  return (
    <section className="py-16 md:py-20 px-6 md:px-12 bg-[#F3EFE6] text-[#333]">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-[350px] sm:h-[450px] md:h-auto group"
        >
          <div className="w-full h-full bg-white rounded-sm relative overflow-hidden flex items-center justify-center border border-black/5">
            <img 
              loading="lazy"
              src={poloImage} 
              alt="Chuqonet Polo Shirt" 
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-[1.5s] ease-out mix-blend-multiply" 
            />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="flex flex-col justify-center py-4 md:py-6"
        >
          <div className="inline-block relative mb-6">
            <h2 className="text-2xl md:text-3xl font-heading font-semibold uppercase text-[#d95a2b] tracking-wide mb-2">
              QUALITY POLO SHIRTS FOR EVERY PURPOSE
            </h2>
            <div className="relative h-[2px] bg-[#d95a2b]/40 w-full sm:w-[80%] max-w-[300px]">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-2 h-2 bg-[#d95a2b] rotate-45" />
            </div>
          </div>
          <div className="space-y-4 text-[#555] font-body text-sm lg:text-base font-normal leading-relaxed">
            <p>
              Chuqonet Global Services Limited is a trusted supplier of high-quality polo shirts designed to meet the needs of businesses, schools, sports teams, organizations, and individuals.
            </p>
            <p>
              We understand that the right apparel reflects professionalism, identity, and confidence. That is why we focus on delivering polo shirts made from quality materials, comfortable fabrics, and durable craftsmanship that stand the test of time.
            </p>
            <p>
              Whether you need branded corporate wear, school uniforms, team apparel, promotional merchandise, or casual everyday polo shirts, we provide reliable solutions tailored to your requirements.
            </p>
            <p className="border-l-2 border-[#d95a2b] pl-4 text-[#333] font-semibold mt-6">
              "We believe great polo shirts should combine comfort, style, durability, and value."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
