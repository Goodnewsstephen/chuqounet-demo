import { motion } from "motion/react";
import { FeaturedCollection } from "@/src/components/FeaturedCollection";
import { Link } from "react-router-dom";

import whiteImg from "../assets/images/white_polo_1780672894683.png";
import blackImg from "../assets/images/black_polo_1780672910482.png";
import navyImg from "../assets/images/navy_polo_1780672924562.png";
import greyImg from "../assets/images/grey_polo_1780672938707.png";
import redImg from "../assets/images/red_polo_1780672981786.png";
import customImg from "../assets/images/custom_polo_1780672954473.png";

export function Collections() {
  const customEasing = [0.16, 1, 0.3, 1];

  const allCollections = [
    {
      title: "White Polo Collection",
      desc: "Classic white polo shirts offering a clean, professional appearance suitable for every occasion.",
      img: whiteImg
    },
    {
      title: "Black Polo Collection",
      desc: "Stylish black polo shirts designed for a bold and professional look.",
      img: blackImg
    },
    {
      title: "Navy Blue Polo Collection",
      desc: "A versatile favorite for businesses, schools, and team uniforms.",
      img: navyImg
    },
    {
      title: "Grey Polo Collection",
      desc: "Modern grey polo shirts that combine comfort, style, and practicality.",
      img: greyImg
    },
    {
      title: "Red Polo Collection",
      desc: "Stand out with vibrant red polo shirts perfect for promotions, teams, and events.",
      img: redImg
    },
    {
      title: "Custom Color Polo Shirts",
      desc: "Choose from a variety of colors and customization options to match your brand or organization.",
      img: customImg
    }
  ];

  return (
    <main className="bg-[#050505] text-white min-h-screen pt-[80px] overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full max-w-7xl mx-auto flex flex-col items-center justify-center mb-16 md:mb-12 mt-4 text-center border border-white/5 rounded-2xl overflow-hidden py-16 px-4 bg-[#111]/30 flex-shrink-0">
        <div className="absolute inset-0 z-0">
          <img 
            src={customImg}
            alt="Collections Hero" 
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
            Our <span className="text-[#d95a2b] drop-shadow-[0_0_20px_rgba(217,90,43,0.4)]">Collections</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: customEasing, delay: 0.2 }}
            className="max-w-2xl text-white/70 text-lg md:text-xl font-light leading-relaxed mb-0"
          >
            Explore our wide range of premium-quality polo shirts available in various colors and styles. Perfect for businesses, schools, sports teams, organizations, events, and everyday wear.
          </motion.p>
        </div>
      </section>

      {/* Reusing Home Component */}
      <FeaturedCollection />

      {/* Grid Collections */}
      <section className="w-full max-w-5xl mx-auto px-4 md:px-12 py-16 md:py-24">
        <div className="mb-10 text-center md:text-left">
          <h2 className="text-[clamp(1.25rem,4vw,1.875rem)] font-display font-bold leading-tight">
            Explore All Polo Shirt Colors
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {allCollections.map((collection, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, ease: customEasing, delay: index * 0.1 }}
              className="group cursor-pointer flex flex-col hover:-translate-y-2 transition-transform duration-500"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#111] border border-white/5 mb-4">
                <img 
                  loading="lazy"
                  src={collection.img} 
                  alt={collection.title}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" 
                />
              </div>
              <h3 className="text-xl md:text-2xl font-display font-bold mb-2 group-hover:text-[#d95a2b] transition-colors">{collection.title}</h3>
              <p className="text-white/50 text-sm font-light leading-relaxed">{collection.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: customEasing }}
        className="w-full bg-[#F3EFE6] text-[#333] py-16 px-4 text-center border-t border-black/10"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="font-heading font-semibold text-[clamp(2.5rem,5vw,4rem)] uppercase mb-6 text-[#d95a2b]">FIND YOUR PERFECT POLO SHIRT</h2>
          <p className="text-[#555] font-body text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10 font-normal">
            Browse our collection of premium polo shirts available in multiple colors, sizes, and customization options.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="https://wa.me/2347038174666?text=Hello,%20I%20would%20like%20to%20inquire%20about%20your%20polo%20shirts%20and%20request%20pricing%20information.%20Please%20assist%20me%20with%20the%20available%20options.%20Thank%20you." target="_blank" rel="noopener noreferrer">
              <button className="w-full sm:w-auto px-10 py-4 bg-[#25D366] text-white font-body font-semibold uppercase tracking-widest text-[11px] hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(37,211,102,0.4)] hover:bg-[#128C7E] transition-all duration-300 shadow-md rounded-full">
                CHAT ON WHATSAPP
              </button>
            </a>
            <Link to="/contact">
              <button className="w-full sm:w-auto px-10 py-4 bg-transparent border-2 border-[#333] text-[#333] font-body font-semibold uppercase tracking-widest text-[11px] hover:-translate-y-1 hover:bg-[#333] hover:text-[#F3EFE6] transition-all duration-300 shadow-md rounded-full">
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
