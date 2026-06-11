import { motion } from "motion/react";
import { Star, Truck, ShieldCheck, RefreshCw, Headphones, Lock, MessageCircle, Plus, Minus, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

import redImg from "../assets/images/red_polo_1780672981786.png";
import blackImg from "../assets/images/black_polo_1780672910482.png";
import navyImg from "../assets/images/navy_polo_1780672924562.png";
import customImg from "../assets/images/custom_polo_1780672954473.png";

const products = [
  {
    id: 1,
    image: redImg,
    badge: "Red",
    badgeColor: "bg-[#d92b2b]",
    title: "Red Polo Shirt",
    price: "₦8,500",
    reviews: 124,
    desc: "A bold and professional choice for businesses, schools, teams, and events.",
  },
  {
    id: 2,
    image: blackImg,
    badge: "Black",
    badgeColor: "bg-[#1a1a1a]",
    title: "Black Polo Shirt",
    price: "₦9,500",
    reviews: 89,
    desc: "A sleek polo shirt designed for comfort, professional appearance, and everyday wear.",
  },
  {
    id: 3,
    image: navyImg,
    badge: "Navy",
    badgeColor: "bg-[#1e3a5f]",
    title: "Navy Blue Polo Shirt",
    price: "₦7,500",
    reviews: 67,
    desc: "A classic and versatile polo shirt suitable for corporate and casual use.",
  },
  {
    id: 4,
    image: customImg,
    badge: "Custom",
    badgeColor: "bg-[#d95a2b]",
    title: "Custom Orders",
    price: "Let's Talk",
    reviews: 43,
    desc: "Get durable and comfortable polo shirts tailored to your exact team colors.",
  }
];

const SIZES = ["S", "M", "L", "XL", "XXL"];

export function BestSelling() {
  const customEasing = [0.16, 1, 0.3, 1];

  // Store quantities for each product
  const [quantities, setQuantities] = useState<{ [key: number]: number }>(
    products.reduce((acc, p) => ({ ...acc, [p.id]: 1 }), {})
  );

  const updateQuantity = (id: number, delta: number) => {
    setQuantities(prev => ({
      ...prev,
      [id]: Math.max(1, (prev[id] || 1) + delta)
    }));
  };

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-[#F7F8F9] relative z-10">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: customEasing }}
          className="mb-12 text-center flex flex-col items-center"
        >
          <div className="flex items-center gap-2 text-[#d95a2b] font-bold tracking-widest uppercase text-sm mb-3">
             <Star className="w-4 h-4 fill-[#d95a2b]" />
             <span>CHOOSE YOUR PERFECT COLOR</span>
             <Star className="w-4 h-4 fill-[#d95a2b]" />
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#111] tracking-tight mb-4">
            Our Polo Shirt Collection
          </h2>
          <p className="text-[#555] text-base md:text-lg max-w-2xl">
            Available in a range of vibrant and classic colors to suit your needs
          </p>
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8 mb-16">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, ease: customEasing, delay: idx * 0.1 }}
              className="bg-white rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col border border-gray-100"
            >
              {/* Image & Badge */}
              <div className="relative w-full aspect-square bg-[#eaeaea] overflow-hidden group">
                <span className={`absolute top-3 left-3 z-10 px-3 py-1 ${product.badgeColor} text-white text-[10px] sm:text-xs font-bold rounded uppercase tracking-wider shadow-md`}>
                  {product.badge}
                </span>
                <img 
                  loading="lazy"
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-5 md:p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-[#1a1a1a] mb-3">{product.title}</h3>
                
                <p className="text-sm text-gray-600 leading-relaxed mb-5 min-h-[60px]">
                  {product.desc}
                </p>
                
                <div className="mt-auto">
                  {/* Sizes */}
                  <div className="mb-4">
                    <span className="text-sm text-gray-700 font-bold whitespace-nowrap">Available Sizes: </span>
                    <span className="text-sm text-gray-600 font-medium whitespace-nowrap">S &bull; M &bull; L &bull; XL &bull; XXL</span>
                  </div>

                  {/* View More */}
                  <Link to="/collections">
                    <button className="w-full bg-transparent hover:bg-[#d95a2b]/5 border-2 border-[#d95a2b] text-[#d95a2b] font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors mb-3">
                      View More <ArrowRight className="w-4 h-4 ml-1" />
                    </button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature Strip */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20px" }}
          transition={{ duration: 0.8, ease: customEasing }}
          className="bg-white rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.04)] border border-gray-100 p-6 md:p-8 flex flex-col items-center gap-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 lg:gap-8 w-full relative">
             <div className="flex items-start gap-4 col-span-1">
               <Truck className="w-8 h-8 text-[#d95a2b] shrink-0" strokeWidth={1.5} />
               <div>
                  <h4 className="text-[15px] font-bold text-[#111] mb-0.5">Fast Delivery</h4>
                  <p className="text-xs text-gray-500">Quick delivery nationwide</p>
               </div>
             </div>

             {/* Divider for desktop */}
             <div className="hidden md:block absolute left-1/4 top-1/2 -translate-y-1/2 w-px h-10 bg-gray-200" />

             <div className="flex items-start gap-4 col-span-1">
               <ShieldCheck className="w-8 h-8 text-[#d95a2b] shrink-0" strokeWidth={1.5} />
               <div>
                  <h4 className="text-[15px] font-bold text-[#111] mb-0.5">Premium Quality</h4>
                  <p className="text-xs text-gray-500">Comfortable and durable fabrics</p>
               </div>
             </div>

             {/* Divider for desktop */}
             <div className="hidden md:block absolute left-2/4 top-1/2 -translate-y-1/2 w-px h-10 bg-gray-200" />

             <div className="flex items-start gap-4 col-span-1">
               <RefreshCw className="w-8 h-8 text-[#d95a2b] shrink-0" strokeWidth={1.5} />
               <div>
                  <h4 className="text-[15px] font-bold text-[#111] mb-0.5">Bulk Orders</h4>
                  <p className="text-xs text-gray-500">Special pricing for large quantities</p>
               </div>
             </div>

             {/* Divider for desktop */}
             <div className="hidden md:block absolute left-3/4 top-1/2 -translate-y-1/2 w-px h-10 bg-gray-200" />

             <div className="flex items-start gap-4 col-span-1">
               <Headphones className="w-8 h-8 text-[#d95a2b] shrink-0" strokeWidth={1.5} />
               <div>
                 <h4 className="text-[15px] font-bold text-[#111] mb-0.5">WhatsApp Support</h4>
                 <p className="text-xs text-gray-500">Quick response, always here</p>
               </div>
             </div>
          </div>
          
          <div className="w-full flex justify-center mt-2">
            <a href="https://wa.me/2347038174666?text=Hello,%20I%20would%20like%20to%20inquire%20about%20your%20polo%20shirts%20and%20request%20pricing%20information.%20Please%20assist%20me%20with%20the%20available%20options.%20Thank%20you." target="_blank" rel="noopener noreferrer">
              <button className="bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-3.5 rounded-full text-sm font-bold shadow-[0_4px_14px_rgba(37,211,102,0.3)] transition-all flex items-center justify-center gap-2 whitespace-nowrap">
                 <MessageCircle className="w-5 h-5" />
                 Chat on WhatsApp
              </button>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
