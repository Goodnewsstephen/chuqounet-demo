import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "COLLECTIONS", path: "/collections" },
    { name: "ABOUT", path: "/about" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Assuming Hero is 100vh
      if (window.scrollY > window.innerHeight - 80) {
        setIsScrolledPastHero(true);
      } else {
        setIsScrolledPastHero(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-[60px] h-[80px] lg:h-[80px] w-full text-white transition-all duration-300 ${
          isScrolledPastHero 
            ? "bg-black" 
            : "bg-black/20 backdrop-blur-md"
        }`}
      >
        {/* Mobile & Tablet View ( < lg ) */}
        <div className="flex lg:hidden items-center justify-between w-full relative z-10">
          {/* Top Left: Logo */}
          <Link to="/" className="flex flex-col items-start justify-center cursor-pointer hover:opacity-80 transition-opacity">
            <span className="font-bold text-[16px] tracking-widest uppercase leading-none">CHUQONET GLOBAL</span>
            <span className="font-medium text-[9px] tracking-[0.15em] uppercase text-[#d95a2b] mt-1">SERVICES LIMITED</span>
          </Link>

          {/* Top Right: Hamburger */}
          <button 
            className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 hover:bg-white/10 transition-colors"
            onClick={() => setIsOpen(true)}
          >
            <Menu className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Desktop View ( >= lg ) */}
        <div className="hidden lg:grid grid-cols-[auto_1fr_auto] items-center w-full relative z-10 max-w-[1440px] mx-auto">
          {/* Left: Logo */}
          <Link to="/" className="flex flex-col items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
            <span className="font-bold text-[18px] xl:text-[20px] tracking-[0.1em] uppercase leading-none">CHUQONET GLOBAL</span>
            <span className="font-medium text-[10px] xl:text-[11px] tracking-[0.18em] uppercase text-[#d95a2b] mt-1.5 text-center">SERVICES LIMITED</span>
          </Link>

          {/* Center Nav Links */}
          <div className="flex items-center justify-center gap-[40px] xl:gap-[60px] text-[13px] tracking-[0.15em] font-bold text-white/70">
            {navLinks.map((link) => {
              const isActive = link.path === location.pathname || (link.path === "/" && location.pathname === "/"); 
              return (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  className={`relative flex items-center justify-center py-2 hover:text-white transition-all duration-300 whitespace-nowrap ${isActive ? "text-white" : ""}`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="navbar-underline"
                      className="absolute -bottom-1 w-[30px] h-[2.5px] bg-[#d95a2b]"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
          </div>

          {/* Right: CONTACT US */}
          <div className="flex items-center justify-end">
            <Link to="/contact">
               <button className="px-[24px] py-[10px] bg-[#d95a2b] hover:bg-[#e26a3f] rounded-[8px] text-white font-semibold tracking-wider text-[12px] shadow-[0_4px_24px_rgba(217,90,43,0.3)] transition-all uppercase whitespace-nowrap">
                 Contact Us
               </button>
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center px-8 lg:hidden"
          >
            {/* Close Button manually inside overlay just in case */}
            <button 
              className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full border border-white/20 hover:bg-white/10 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-5 h-5 text-white" />
            </button>

            <div className="flex flex-col items-center justify-center gap-8 md:gap-10 w-full max-w-[280px] text-center">
              {navLinks.map(link => (
                <Link key={link.name} to={link.path} onClick={() => setIsOpen(false)} className="text-2xl md:text-3xl tracking-[0.2em] font-semibold text-white/70 hover:text-white transition-colors uppercase pb-2">{link.name}</Link>
              ))}
              <Link to="/contact" onClick={() => setIsOpen(false)} className="w-full mt-4">
                <button 
                  className="w-full py-5 bg-gradient-to-r from-[#d95a2b] to-[#e26a3f] rounded-lg text-white font-bold uppercase tracking-widest text-sm md:text-base shadow-[0_0_20px_rgba(217,90,43,0.3)]"
                >
                  Contact Us
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

