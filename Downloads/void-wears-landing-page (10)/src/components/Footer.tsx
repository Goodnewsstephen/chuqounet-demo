import { useState } from "react";
import { motion } from "motion/react";
import { useLocation, Link } from "react-router-dom";
import { Facebook, Instagram } from "lucide-react";

export function Footer() {
  const location = useLocation();
  const hideFooterBoxes = location.pathname === "/collections" || location.pathname === "/contact";
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <footer className="bg-[#050505] pt-16 pb-8 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto border-b border-white/10 pb-16 mb-10">
        {/* SEO Content Area (Last box before footer contents) */}
        {!hideFooterBoxes && (
          <div className="bg-white/5 p-6 md:p-8 text-xs md:text-sm text-white/50 font-light leading-relaxed max-w-4xl mx-auto rounded-sm border border-white/5 text-center md:text-left">
            <h3 className="text-white/80 font-bold mb-3 uppercase tracking-widest text-sm font-mono">Delivering Excellence in Every Polo Shirt</h3>
            <p className="mb-4">
              At CHUQONET GLOBAL SERVICES LIMITED, we provide premium-quality polo shirts designed for businesses, schools, sports teams, organizations, and individuals who value style, comfort, and professionalism.
              {!isExpanded && (
                <span 
                  className="md:hidden text-[#d95a2b] cursor-pointer ml-1 font-medium hover:text-[#e26a3f] transition-colors"
                  onClick={() => setIsExpanded(true)}
                >
                  Read more
                </span>
              )}
            </p>
            <div className={`${isExpanded ? 'block' : 'hidden md:block'}`}>
              <p className="mb-4">
                Our polo shirts are crafted from high-quality materials that deliver exceptional comfort, durability, and a refined appearance. Whether you need corporate uniforms, branded team wear, school apparel, or stylish everyday polo shirts, we offer solutions tailored to your needs.
              </p>
              <p>
                With a commitment to quality craftsmanship, custom branding options, and outstanding customer service, we help our customers make a lasting impression with polo shirts designed to look great and perform even better.
                {isExpanded && (
                  <span 
                    className="md:hidden text-[#d95a2b] cursor-pointer ml-1 font-medium hover:text-[#e26a3f] transition-colors"
                    onClick={() => setIsExpanded(false)}
                  >
                    Show less
                  </span>
                )}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Standard Footer Links */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-sm">
        
        {/* Column 1: Company Description */}
        <div>
          <span className="font-display font-bold text-lg tracking-widest uppercase mb-4 block text-white">
            CHUQONET GLOBAL<br/>SERVICES LIMITED
          </span>
          <p className="text-white/50 font-light leading-relaxed mb-6">
            Premium-quality polo shirts for businesses, schools, sports teams, organizations, and individuals. Designed for comfort, durability, and professional style.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-white/80 font-mono">Quick Links</h4>
          <ul className="space-y-2 text-white/50 font-light">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/collections" className="hover:text-white transition-colors">Collections</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Request a Quote</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">FAQs</Link></li>
          </ul>
        </div>

        {/* Column 3: Products */}
        <div>
          <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-white/80 font-mono">Our Products</h4>
          <ul className="space-y-2 text-white/50 font-light">
            <li><Link to="/collections" className="hover:text-white transition-colors">Corporate Polo Shirts</Link></li>
            <li><Link to="/collections" className="hover:text-white transition-colors">Custom Logo Polo Shirts</Link></li>
            <li><Link to="/collections" className="hover:text-white transition-colors">School Polo Shirts</Link></li>
            <li><Link to="/collections" className="hover:text-white transition-colors">Sports Team Polo Shirts</Link></li>
            <li><Link to="/collections" className="hover:text-white transition-colors">Bulk Order Polo Shirts</Link></li>
            <li><Link to="/collections" className="hover:text-white transition-colors">Premium Polo Shirts</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact Information */}
        <div>
          <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-white/80 font-mono">Contact Information</h4>
          <ul className="space-y-3 text-white/50 font-light">
            <li className="flex items-start gap-3">
              <span className="text-lg">📍</span> 
              <span>C20 Mile one market opposite police station Ikwerre road</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-lg">📞</span> 
              <span>+234 703 817 4666</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-lg">✉️</span> 
              <a href="mailto:chuqonetglobalservceslimited@gmail.com" className="hover:text-white transition-colors break-all">chuqonetglobalservceslimited@gmail.com</a>
            </li>
            <li className="flex items-start gap-3 mt-4">
              <span className="text-lg">💬</span> 
              <a href="https://wa.me/2347038174666?text=Hello,%20I%20would%20like%20to%20inquire%20about%20your%20polo%20shirts%20and%20request%20pricing%20information.%20Please%20assist%20me%20with%20the%20available%20options.%20Thank%20you." target="_blank" rel="noopener noreferrer" className="text-[#25D366] hover:text-[#128C7E] font-medium transition-colors">
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mt-16 pt-8 border-t border-white/10 text-[10px] sm:text-xs font-mono text-white/30 tracking-widest uppercase gap-4">
        <p>&copy; 2026 CHUQONET GLOBAL SERVICES LIMITED. All Rights Reserved.</p>
        <div className="flex gap-4 md:gap-6 flex-wrap justify-center">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span>|</span>
          <Link to="/collections" className="hover:text-white transition-colors">Collections</Link>
          <span>|</span>
          <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
          <span>|</span>
          <Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link>
        </div>
      </div>
    </footer>
  );
}
