import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Truck, Star, ShoppingBag, Check, Facebook, Instagram, Tag, Package } from "lucide-react";
import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import redImage from "../assets/images/red_polo_1780672981786.png";
import whiteImage from "../assets/images/white_polo_1780672894683.png";
import navyBlueImage from "../assets/images/navy_polo_1780672924562.png";
import blackImage from "../assets/images/black_polo_1780672910482.png";
import greyImage from "../assets/images/grey_polo_1780672938707.png";

const COLORS = [
  { id: 'Red', hex: '#d92b2b', image: redImage },
  { id: 'White', hex: '#f0f0f0', image: whiteImage },
  { id: 'Navy', hex: '#1e3a5f', image: navyBlueImage },
  { id: 'Black', hex: '#1a1a1a', image: blackImage },
  { id: 'Grey', hex: '#808080', image: greyImage },
];

export const Hero = React.memo(() => {
  const [currentColorIndex, setCurrentColorIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const currentColor = COLORS[currentColorIndex];

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentColorIndex((prev) => (prev === 0 ? COLORS.length - 1 : prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentColorIndex((prev) => (prev === COLORS.length - 1 ? 0 : prev + 1));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000); // Auto-slide every 5 seconds
    return () => clearInterval(timer);
  }, [handleNext]);

  return (
    <section className="relative h-auto lg:h-screen w-full flex flex-col items-center justify-center pt-[80px] md:pt-[100px] lg:pt-[80px] overflow-hidden bg-[#0d0d0d] pb-10 md:pb-[20px] lg:pb-2 xl:pb-2">
      
      {/* Background Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[750px] lg:w-[850px] h-[600px] md:h-[750px] lg:h-[850px] rounded-full blur-[100px] md:blur-[140px] opacity-[0.25] pointer-events-none transition-colors duration-700"
        style={{ backgroundColor: '#d95a2b' }}
      />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-[1440px] px-4 md:px-6 lg:px-[60px] mx-auto flex flex-col h-full"
      >

        {/* DESKTOP VIEW ( >= lg ) */}
        <div className="hidden lg:grid items-start h-full w-full lg:pt-8 xl:pt-10 gap-8 xl:gap-10 pb-16" style={{ gridTemplateColumns: '1fr 1.2fr 1fr' }}>
          
          {/* LEFT COLUMN - Now Right Content */}
          <div className="flex flex-col gap-4 w-full max-w-[280px] xl:max-w-[320px] ml-auto">
             {/* Heading & Desc */}
             <div className="flex flex-col gap-2 mt-2">
                <motion.h1 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                  className="text-[28px] lg:text-[30px] xl:text-[34px] font-thin text-white leading-[1.2] tracking-normal select-none" style={{ fontFamily: "'Oswald', sans-serif" }}>
                  Where Quality Meets<br className="hidden sm:block" />Comfort and Style
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
                  className="text-[14px] lg:text-[14px] xl:text-[16px] text-gray-300 font-normal leading-relaxed">
                  High-quality polo shirts tailored to help you look professional, confident, and comfortable every day.
                </motion.p>
             </div>

             {/* Structured List of Perks */}
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
               className="flex flex-wrap items-center gap-2 text-[10px] xl:text-[11px] text-gray-400 font-medium tracking-wider"
             >
               <div className="flex items-center gap-1.5 whitespace-nowrap">
                 <Star className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-white/70" /> Premium Quality
               </div>
               <div className="w-1 h-1 bg-white/20 rounded-full" />
               <div className="flex items-center gap-1.5 whitespace-nowrap">
                 <Tag className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-white/70" /> Affordable Pricing
               </div>
               <div className="w-1 h-1 bg-white/20 rounded-full" />
               <div className="flex items-center gap-1.5 whitespace-nowrap">
                 <Package className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-white/70" /> Bulk Orders
               </div>
             </motion.div>

             {/* CTAs */}
             <motion.div 
               initial={{ opacity: 0, y: 15 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
               className="flex flex-row items-center gap-2 w-full max-w-[320px] xl:max-w-[360px] mt-2"
             >
                <a href="https://wa.me/2347038174666?text=Hello,%20I%20would%20like%20to%20inquire%20about%20your%20polo%20shirts%20and%20request%20pricing%20information.%20Please%20assist%20me%20with%20the%20available%20options.%20Thank%20you." target="_blank" rel="noopener noreferrer" className="flex-1 w-full relative group">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    animate={{ scale: [1, 1.03, 1] }}
                    transition={{ duration: 1, ease: "easeInOut", repeat: Infinity, repeatDelay: 7 }}
                    className="w-full flex-col items-center justify-center py-3.5 xl:py-4 bg-[#d95a2b] hover:bg-[#e26a3f] text-white font-bold uppercase tracking-widest text-[10px] xl:text-[11px] rounded-lg transition-colors shadow-[0_10px_30px_-10px_rgba(217,90,43,0.5)] hover:shadow-[0_15px_35px_-10px_rgba(217,90,43,0.7)]"
                  >
                    CHAT ON WHATSAPP
                  </motion.button>
                </a>
                <Link to="/collections" className="flex-1 w-full">
                  <motion.button 
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.2 }}
                    className="w-full flex-col items-center justify-center py-3.5 xl:py-4 bg-transparent border border-white/20 hover:border-white/50 text-white font-bold uppercase tracking-widest text-[10px] xl:text-[11px] rounded-lg transition-colors text-center"
                  >
                    BROWSE POLO SHIRTS
                  </motion.button>
                </Link>
             </motion.div>

             {/* Social Links */}
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ duration: 0.4, delay: 1.2, ease: "easeOut" }}
               className="flex items-center gap-4 mt-6"
             >
                <a href="https://www.facebook.com/share/1BHrGgexBs/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-all group">
                   <Facebook className="w-4 h-4 text-gray-400 group-hover:text-white" />
                </a>
                <a href="https://www.instagram.com/chuqonet_services_?igsh=OGQ5ZDc2ODk2ZA==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-all group">
                   <Instagram className="w-4 h-4 text-gray-400 group-hover:text-white" />
                </a>
             </motion.div>
          </div>

          {/* CENTER IMAGE - Column 2 */}
          <div className="flex flex-col gap-4 items-center justify-start relative w-full h-full lg:min-h-[400px] xl:min-h-[450px]">
             {/* Image container aligned evenly */}
             <motion.div 
               initial={{ opacity: 0, scale: 0.92, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
               className="relative w-full max-w-[280px] xl:max-w-[320px] flex items-center justify-center mx-auto"
             >
               <button 
                 onClick={handlePrev}
                 className="absolute left-0 z-30 w-10 h-10 xl:w-12 xl:h-12 rounded-full bg-[#111]/85 border border-[#333] flex items-center justify-center shadow-xl hover:border-white/30 transition-all hover:bg-[#1a1a1a]"
               >
                 <ChevronLeft className="w-5 h-5 xl:w-6 xl:h-6 text-white" />
               </button>
               
               <motion.div 
                 animate={{ y: [0, -6, 0] }}
                 transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
                 className="relative w-[85%] lg:max-w-[220px] xl:max-w-[260px] aspect-[4/5] overflow-hidden flex items-center justify-center z-20 pointer-events-none drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)] rounded-[20px]"
               >
                  <AnimatePresence mode="popLayout">
                    <motion.img 
                      key={currentColor.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.05 }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                      src={currentColor.image} 
                      alt="Style Shirt" 
                      className="absolute inset-0 w-full h-full object-cover block mx-auto rounded-[20px]"
                    />
                  </AnimatePresence>
               </motion.div>

               <button 
                 onClick={handleNext}
                 className="absolute right-0 z-30 w-10 h-10 xl:w-12 xl:h-12 rounded-full bg-[#111]/85 border border-[#333] flex items-center justify-center shadow-xl hover:border-white/30 transition-all hover:bg-[#1a1a1a]"
               >
                 <ChevronRight className="w-5 h-5 xl:w-6 xl:h-6 text-white" />
               </button>
             </motion.div>

             {/* Desktop Color Selector */}
             <motion.div 
               initial={{ opacity: 0, y: 15 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.5, delay: 1.0, ease: "easeOut" }}
               className="w-full relative z-30 bg-[#111111]/45 backdrop-blur-md border border-white/10 rounded-[18px] p-3 max-w-[260px] xl:max-w-[300px] mx-auto shadow-2xl mt-4"
             >
               <div className="flex items-center justify-between mb-3 px-1 select-none text-[9px] xl:text-[10px]">
                 <span className="font-bold text-gray-400 uppercase tracking-widest">AVAILABLE COLORS</span>
                 <span className="font-medium text-gray-400">Selected: <span className="text-[#d95a2b] font-bold">{currentColor.id}</span></span>
               </div>
               
               <div className="flex items-center justify-center gap-2.5 xl:gap-3">
                 {COLORS.map((color, index) => (
                   <motion.div 
                     key={color.id}
                     initial={{ opacity: 0, scale: 0.8 }}
                     animate={{ opacity: 1, scale: 1 }}
                     transition={{ duration: 0.4, delay: 1.0 + (index * 0.06), ease: "easeOut" }}
                     onClick={() => setCurrentColorIndex(index)}
                     className={`relative flex items-center justify-center w-[34px] h-[34px] xl:w-[40px] xl:h-[40px] rounded-full cursor-pointer transition-all ${index === currentColorIndex ? 'border-2 border-white scale-110' : 'border border-white/10 opacity-70 hover:opacity-100 hover:scale-105'}`}
                   >
                     <div 
                       className="w-[26px] h-[26px] xl:w-[30px] xl:h-[30px] rounded-full flex items-center justify-center shadow-inner"
                       style={{ backgroundColor: color.hex }}
                     >
                       {index === currentColorIndex && (
                         <Check className="w-4 h-4 text-white drop-shadow-md" strokeWidth={3} />
                       )}
                     </div>
                   </motion.div>
                 ))}
               </div>
             </motion.div>
          </div>

          {/* RIGHT COLUMN - Now Left Content */}
          <div className="flex flex-col gap-4 w-full max-w-[280px] xl:max-w-[320px] mr-auto">
            {/* Features List */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.9, ease: "easeOut" }}
              className="flex items-center gap-5 group"
            >
              <Star className="w-8 h-8 text-[#d95a2b]" strokeWidth={1.2} />
              <div className="flex flex-col gap-1">
                <span className="text-[13px] font-bold text-white tracking-wider uppercase">Premium Quality</span>
                <span className="text-[12px] text-gray-400 leading-tight">Comfortable, durable fabrics built to last</span>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1.02, ease: "easeOut" }}
              className="h-px w-full max-w-[220px] bg-white/10" 
            />
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1.02, ease: "easeOut" }}
              className="flex items-center gap-5 group"
            >
              <ShoppingBag className="w-8 h-8 text-[#d95a2b]" strokeWidth={1.2} />
              <div className="flex flex-col gap-1">
                <span className="text-[13px] font-bold text-white tracking-wider uppercase">School & Team Wear</span>
                <span className="text-[12px] text-gray-400 leading-tight">Reliable apparel for groups and organizations</span>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1.14, ease: "easeOut" }}
              className="h-px w-full max-w-[220px] bg-white/10" 
            />
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1.14, ease: "easeOut" }}
              className="flex items-center gap-5 group"
            >
              <Truck className="w-8 h-8 text-[#d95a2b]" strokeWidth={1.2} />
              <div className="flex flex-col gap-1">
                <span className="text-[13px] font-bold text-white tracking-wider uppercase">Bulk Orders</span>
                <span className="text-[12px] text-gray-400 leading-tight">Special pricing for schools, teams & businesses</span>
              </div>
            </motion.div>

            {/* Rating Card */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1.26, ease: "easeOut" }}
              className="w-full max-w-[220px] bg-[#0a0a0a]/90 border border-white/10 rounded-[20px] p-6 flex flex-col items-start shadow-[0_0_40px_rgba(0,0,0,0.5)] shrink-0 select-none mt-4"
            >
              <div className="flex items-center gap-1.5 bg-[#4d2511]/45 text-[#ffc199] text-[10px] font-bold uppercase px-3 py-1.5 rounded-full tracking-wider mb-4">
                 BULK ORDERS WELCOME
              </div>
              
              <div className="flex flex-col gap-2 w-full mt-2">
                <span className="text-[12px] xl:text-[14px] font-bold text-white leading-tight tracking-tight">Businesses • Schools • Teams</span>
                <span className="text-[11px] xl:text-[12px] text-gray-400 leading-none font-medium">Contact us today</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* TABLET VIEW ( md and < lg ) */}
        <div className="hidden md:grid lg:hidden grid-cols-[1fr_1.5fr_1fr] gap-4 items-center h-full w-full pb-[40px] md:pb-0 pt-[14px] md:pt-0">
          {/* LEFT COLUMN - Now Right Content */}
          <div className="flex flex-col items-start text-left h-full justify-center pt-[22px] ml-auto w-full max-w-[220px]">
            <motion.h1 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="text-[24px] md:text-[26px] font-thin text-white leading-[1.1] tracking-normal mb-3 text-left font-heading select-none whitespace-normal" style={{ fontFamily: "'Oswald', sans-serif" }}>
              Where Quality<br />Meets Comfort<br />and Style
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="text-[13px] text-gray-300 font-normal leading-snug mb-5 select-none font-sans">
              High-quality polo shirts tailored to help you look professional, confident, and comfortable every day.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="flex items-center gap-2 text-[9px] text-gray-400 font-semibold uppercase tracking-wider mb-6 w-full select-none flex-wrap">
               <div className="flex items-center gap-1.5 shrink-0">
                 <Star className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
                 <span>Premium<br className="hidden lg:block"/>Quality</span>
               </div>
               <div className="flex items-center gap-1.5 shrink-0">
                 <Tag className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
                 <span>Affordable<br className="hidden lg:block"/>Pricing</span>
               </div>
               <div className="flex items-center gap-1.5 shrink-0 mt-1">
                 <Package className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
                 <span>Bulk Orders</span>
               </div>
            </motion.div>

            <motion.a 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
              href="https://wa.me/2347038174666?text=Hello,%20I%20would%20like%20to%20inquire%20about%20your%20polo%20shirts%20and%20request%20pricing%20information.%20Please%20assist%20me%20with%20the%20available%20options.%20Thank%20you." target="_blank" rel="noopener noreferrer" className="block w-full max-w-[220px] mb-3">
              <motion.button 
                whileHover={{ scale: 1.03 }}
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 1, ease: "easeInOut", repeat: Infinity, repeatDelay: 7 }}
                className="flex items-center justify-center gap-2 px-4 py-3.5 bg-[#d95a2b] hover:bg-[#e26a3f] text-white font-bold uppercase tracking-widest text-[11px] rounded-[10px] transition-colors shadow-[0_4px_24px_rgba(217,90,43,0.3)] w-full">
                CHAT ON WHATSAPP
              </motion.button>
            </motion.a>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
              className="block w-full max-w-[220px] mb-4"
            >
              <Link to="/collections">
                <motion.button 
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center gap-2 px-4 py-3.5 bg-transparent border border-white/20 hover:border-white/50 text-white font-bold uppercase tracking-widest text-[11px] rounded-[10px] transition-colors w-full">
                  BROWSE POLO SHIRTS
                </motion.button>
              </Link>
            </motion.div>

            {/* Social Links */}
             <div className="flex items-center gap-4 mt-2">
                <a href="https://www.facebook.com/share/1BHrGgexBs/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-all group">
                   <Facebook className="w-3.5 h-3.5 text-gray-400 group-hover:text-white" />
                </a>
                <a href="https://www.instagram.com/chuqonet_services_?igsh=OGQ5ZDc2ODk2ZA==" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-all group">
                   <Instagram className="w-3.5 h-3.5 text-gray-400 group-hover:text-white" />
                </a>
             </div>
          </div>

          {/* CENTER COLUMN - Image & Colors */}
          <div className="flex flex-col items-center justify-center relative h-full w-full py-[11px] min-w-0 shrink-0">
            {/* Main Product Image Container */}
            <div className="relative w-full flex-1 flex items-center justify-center min-h-[400px] min-w-0 shrink-0">
              
              {/* Nav Arrows */}
              <button 
                onClick={handlePrev}
                className="absolute left-0 top-1/2 -translate-y-1/2 md:-left-2 z-30 w-10 h-10 rounded-full bg-[#111111]/85 flex items-center justify-center text-white border border-white/10 hover:border-white/30 transition-all shadow-[0_0_20px_rgba(0,0,0,0.5)] group"
              >
                <ChevronLeft className="w-5 h-5 text-gray-400 group-hover:text-white" />
              </button>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
                transition={{ 
                  opacity: { duration: 0.7, delay: 0.5 },
                  scale: { duration: 0.7, delay: 0.5 },
                  y: { duration: 8, ease: "easeInOut", repeat: Infinity, delay: 0.5 }
                }}
                className="relative w-[85%] max-w-[550px] aspect-[4/5] overflow-hidden flex items-center justify-center z-20 pointer-events-none rounded-[20px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
              >
                <AnimatePresence mode="popLayout">
                  <motion.img 
                    key={`tab-img-${currentColor.id}`}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.03 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    src={currentColor.image} 
                    alt="Style Shirt" 
                    className="absolute inset-0 w-full h-full object-cover block rounded-[20px]"
                  />
                </AnimatePresence>
              </motion.div>

              <button 
                onClick={handleNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 md:-right-2 z-30 w-10 h-10 rounded-full bg-[#111111]/85 flex items-center justify-center text-white border border-white/10 hover:border-white/30 transition-all shadow-[0_0_20px_rgba(0,0,0,0.5)] group"
              >
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-white" />
              </button>
            </div>

            {/* Color Selector */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="w-full relative mt-[-10px] md:-mt-[20px] z-30 bg-[#111111]/45 backdrop-blur-md border border-white/10 rounded-[18px] p-3 max-w-[280px] mx-auto shadow-2xl"
            >
              <div className="flex items-center justify-between mb-3 px-1 select-none">
                <span className="text-[9px] font-bold text-gray-400 tracking-[0.2em] uppercase">AVAILABLE COLORS</span>
                <span className="text-[10px] text-gray-400 font-medium">Selected: <span className="text-[#d95a2b] font-bold">{currentColor.id}</span></span>
              </div>
              <div className="flex items-center justify-center gap-2.5">
                {COLORS.map((color, index) => (
                  <div 
                    key={`tab-color-${color.id}`}
                    onClick={() => setCurrentColorIndex(index)}
                    className={`relative flex items-center justify-center w-[36px] h-[36px] rounded-full cursor-pointer transition-all ${index === currentColorIndex ? 'border-2 border-white scale-115' : 'border border-white/10 opacity-70 hover:opacity-100 hover:scale-105'}`}
                  >
                    <div 
                      className="w-[28px] h-[28px] rounded-full flex items-center justify-center shadow-inner"
                      style={{ backgroundColor: color.hex }}
                    >
                       {index === currentColorIndex && (
                         <Check className="w-4 h-4 text-white drop-shadow-md" strokeWidth={3} />
                       )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN - Now Left Content */}
          <div className="flex flex-col h-full justify-center pt-[22px] gap-8 mr-auto w-full max-w-[220px]">
            
            {/* Features List */}
            <div className="flex flex-col w-full max-w-[200px]">
              {/* Feature 1 */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
                className="flex items-center gap-3 select-none"
              >
                <div className="w-[48px] h-[48px] rounded-[12px] border border-white/10 bg-[#111111]/90 shadow-lg flex items-center justify-center shrink-0">
                  <Star className="w-5 h-5 text-[#d95a2b]" strokeWidth={1.8} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold text-white uppercase tracking-wider">Premium Quality</span>
                  <span className="text-[10px] text-gray-400 mt-0.5 leading-none">Built to last</span>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="h-4 w-px bg-white/15 ml-[24px]" 
              />
              
              {/* Feature 2 */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.6, ease: "easeOut" }}
                className="flex items-center gap-3 select-none"
              >
                <div className="w-[48px] h-[48px] rounded-[12px] border border-white/10 bg-[#111111]/90 shadow-lg flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-5 h-5 text-[#d95a2b]" strokeWidth={1.8} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold text-white uppercase tracking-wider">School & Team Wear</span>
                  <span className="text-[10px] text-gray-400 mt-0.5 leading-none">Reliable apparel</span>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="h-4 w-px bg-white/15 ml-[24px]" 
              />
              
              {/* Feature 3 */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
                className="flex items-center gap-3 select-none"
              >
                <div className="w-[48px] h-[48px] rounded-[12px] border border-white/10 bg-[#111111]/90 shadow-lg flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5 text-[#d95a2b]" strokeWidth={1.8} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold text-white uppercase tracking-wider">Bulk Orders</span>
                  <span className="text-[10px] text-gray-400 mt-0.5 leading-none">Special pricing</span>
                </div>
              </motion.div>
            </div>

            {/* Rating Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="w-[190px] bg-[#111]/40 border border-white/10 rounded-[20px] p-4 flex flex-col items-center text-center shadow-[0_0_40px_rgba(0,0,0,0.5)] shrink-0 select-none"
            >
              <div className="flex items-center justify-center gap-1.5 bg-[#4d2511]/45 text-[#ffc199] text-[9px] font-bold uppercase px-2.5 py-1 rounded-full tracking-wider mb-2 w-fit">
                 BULK ORDERS WELCOME
              </div>
              <div className="flex flex-col w-full text-center mt-2 mb-3">
                <span className="text-[14px] font-bold text-white leading-tight tracking-tight">Businesses • Schools • Teams</span>
                <span className="text-[11px] text-gray-400 mt-2 leading-none font-medium">Contact us today</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* MOBILE ONLY SECTION ( < md ) */}
        <div className="flex md:hidden flex-col w-full bg-[#151515] border border-white/5 rounded-[24px] p-6 items-center relative z-20 overflow-visible mt-2">
          
          <motion.h1 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="text-[28px] sm:text-[34px] font-thin text-white leading-tight tracking-normal mb-6 text-center font-heading" style={{ fontFamily: "'Oswald', sans-serif" }}>
            Where Quality Meets Comfort and Style
          </motion.h1>

          <div className="flex items-start justify-center gap-2 w-full mb-6 max-w-[280px]">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25, ease: "easeOut" }}
              className="flex flex-col items-center flex-1 mt-1">
              <Star className="w-6 h-6 text-[#d95a2b] mb-3" strokeWidth={1.5} />
              <span className="text-[8px] sm:text-[9px] text-[#cccccc] uppercase text-center tracking-widest leading-[1.6]">PREMIUM<br/>QUALITY</span>
            </motion.div>
            <div className="w-[1px] h-[40px] bg-white/10 mt-1" />
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.35, ease: "easeOut" }}
              className="flex flex-col items-center flex-1">
               <Tag className="w-6 h-6 text-[#d95a2b] mb-3" strokeWidth={1.5} />
               <span className="text-[8px] sm:text-[9px] text-[#cccccc] uppercase text-center tracking-widest leading-[1.6]">AFFORDABLE<br/>PRICING</span>
            </motion.div>
            <div className="w-[1px] h-[40px] bg-white/10 mt-1" />
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.45, ease: "easeOut" }}
              className="flex flex-col items-center flex-1 mt-1">
               <Package className="w-6 h-6 text-[#d95a2b] mb-3" strokeWidth={1.5} />
               <span className="text-[8px] sm:text-[9px] text-[#cccccc] uppercase text-center tracking-widest leading-[1.6]">BULK<br/>ORDERS</span>
            </motion.div>
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
            className="text-[14px] text-[#cccccc] font-normal leading-relaxed text-center mb-6 max-w-[280px] tracking-wide">
             High-quality polo shirts tailored to help you look professional, confident, and comfortable every day.
          </motion.p>

          <motion.a 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65, ease: "easeOut" }}
            href="https://wa.me/2347038174666?text=Hello,%20I%20would%20like%20to%20inquire%20about%20your%20polo%20shirts%20and%20request%20pricing%20information.%20Please%20assist%20me%20with%20the%20available%20options.%20Thank%20you." target="_blank" rel="noopener noreferrer" className="w-full max-w-[320px] mb-3 block">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 1, ease: "easeInOut", repeat: Infinity, repeatDelay: 7 }}
              className="w-full py-[18px] bg-[#d95a2b] hover:bg-[#e26a3f] text-white font-bold uppercase tracking-widest text-[13px] rounded-[6px] transition-colors shadow-[0_4px_24px_rgba(217,90,43,0.3)] hover:shadow-[0_8px_30px_rgba(217,90,43,0.5)]">
              CHAT ON WHATSAPP
            </motion.button>
          </motion.a>
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.70, ease: "easeOut" }}
            className="w-full max-w-[320px] mb-4 block"
          >
            <Link to="/collections">
              <motion.button 
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.2 }}
                className="w-full py-[18px] bg-transparent border border-white/20 hover:border-white/50 text-white font-bold uppercase tracking-widest text-[13px] rounded-[6px] transition-colors">
                BROWSE POLO SHIRTS
              </motion.button>
            </Link>
          </motion.div>

          {/* Social Links */}
           <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.8, ease: "easeOut" }}
              className="flex items-center gap-4 mb-4">
              <a href="https://www.facebook.com/share/1BHrGgexBs/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-all group">
                 <Facebook className="w-4 h-4 text-gray-400 group-hover:text-white" />
              </a>
              <a href="https://www.instagram.com/chuqonet_services_?igsh=OGQ5ZDc2ODk2ZA==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-all group">
                 <Instagram className="w-4 h-4 text-gray-400 group-hover:text-white" />
              </a>
           </motion.div>

          {/* Mobile Image Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.9, ease: "easeOut" }}
            className="relative w-full flex-1 flex items-center justify-center my-6">
            <button onClick={handlePrev} className="absolute left-[0px] z-30 w-10 h-10 rounded-full bg-[#111111]/85 border border-white/10 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:border-white/30 transition-all">
              <ChevronLeft className="w-5 h-5 text-gray-400" />
            </button>
            
            <motion.div 
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
              className="relative w-[70%] max-w-[320px] aspect-[4/5] overflow-hidden flex items-center justify-center z-20 pointer-events-none rounded-[20px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
            >
              <AnimatePresence mode="popLayout">
                <motion.img 
                  key={`mobile-${currentColor.id}`}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.03 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  src={currentColor.image} 
                  alt="Style Shirt" 
                  className="absolute inset-0 w-full h-full object-cover block rounded-[20px]"
                />
              </AnimatePresence>
            </motion.div>

            <button onClick={handleNext} className="absolute right-[0px] z-30 w-10 h-10 rounded-full bg-[#111111]/85 border border-white/10 flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:border-white/30 transition-all">
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.1, ease: "easeOut" }}
            className="flex flex-col w-full items-center relative z-30 pt-2 pb-4">
            <div className="flex items-center gap-6 w-full mb-8 relative px-4">
              <div className="flex-1 h-[1px] bg-white/10"></div>
              <span className="text-[10px] font-bold text-gray-400 tracking-[0.25em] uppercase shrink-0">CHOOSE COLOR</span>
              <div className="flex-1 h-[1px] bg-white/10"></div>
            </div>
            
            <div className="flex items-center justify-center gap-4">
              {COLORS.map((color, index) => (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 1.1 + (index * 0.05), ease: "easeOut" }}
                  key={`mob-col-${color.id}`}
                  onClick={() => setCurrentColorIndex(index)}
                  className={`relative flex items-center justify-center w-[36px] h-[36px] rounded-full cursor-pointer transition-all ${index === currentColorIndex ? 'border-2 border-white scale-110' : 'border-2 border-transparent opacity-80 hover:opacity-100 hover:scale-105'}`}
                >
                  <div 
                    className="w-[28px] h-[28px] rounded-full shadow-inner"
                    style={{ backgroundColor: color.hex }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

      </motion.div>
    </section>
  );
});
