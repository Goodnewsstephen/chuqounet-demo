import { useRef, useEffect, useState } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

export function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isManualScrolling, setIsManualScrolling] = useState(false);

  const testimonials = [
    { quote: "The fabric feels premium, the fit is perfect, and the designs look even better in person.", author: "James D.", title: "The quality is amazing." },
    { quote: "Comfortable, stylish, and easy to style with almost anything.", author: "Michael S.", title: "Best polo shirts I've bought." },
    { quote: "Void Wears helped bring my brand ideas to life with amazing print quality.", author: "Sarah T.", title: "Perfect custom shirts." },
    { quote: "I've placed a bulk order for my team and everyone loves them. Incredible attention to detail.", author: "David R.", title: "Exceeded expectations!" },
    { quote: "The textures and colors are exactly as shown. These have become my daily go-to shirts.", author: "Emily L.", title: "A must-have staple." },
    { quote: "Customer service was fantastic and the overall aesthetic perfectly fits what I was looking for.", author: "Chris B.", title: "Sleek and minimalist." }
  ];

  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

  useEffect(() => {
    let animationFrameId: number;
    let scrollSpeed = 0.5;

    const scroll = () => {
      if (scrollRef.current && !isHovered && !isManualScrolling) {
        scrollRef.current.scrollLeft += scrollSpeed;
        
        const cardWidth = scrollRef.current.children[0]?.clientWidth || 0;
        const gap = 24; // gap-6 is 24px
        const singleSetWidth = (cardWidth + gap) * testimonials.length;
        
        // Loop when reaching the end of the first duplicate set
        if (scrollRef.current.scrollLeft >= singleSetWidth * 2) {
          scrollRef.current.scrollLeft -= singleSetWidth;
        } else if (scrollRef.current.scrollLeft <= 0) {
          scrollRef.current.scrollLeft += singleSetWidth;
        }
      }
      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered, isManualScrolling, testimonials.length]);

  const handlePrev = () => {
    if (scrollRef.current) {
      setIsManualScrolling(true);
      const cardWidth = scrollRef.current.children[0].clientWidth;
      const gap = 24;
      scrollRef.current.scrollBy({ left: -(cardWidth + gap) * 2, behavior: 'smooth' });
      setTimeout(() => setIsManualScrolling(false), 800);
    }
  };

  const handleNext = () => {
    if (scrollRef.current) {
      setIsManualScrolling(true);
      const cardWidth = scrollRef.current.children[0].clientWidth;
      const gap = 24;
      scrollRef.current.scrollBy({ left: (cardWidth + gap) * 2, behavior: 'smooth' });
      setTimeout(() => setIsManualScrolling(false), 800);
    }
  };

  return (
    <section className="pt-20 pb-12 md:pt-28 md:pb-16 px-6 md:px-12 bg-[#050505]">
      <div className="max-w-[1400px] mx-auto text-center relative">
        <h2 className="text-[clamp(1.25rem,4vw,1.875rem)] font-display font-bold leading-tight mb-12 text-white">
          What Our Customers Say
        </h2>

        <div className="relative w-full flex items-center justify-center">
          
          <button 
            onClick={handlePrev}
            className="absolute left-0 md:-left-6 lg:left-0 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white border border-white/10 hover:border-[#d95a2b] hover:shadow-[0_0_15px_rgba(217,90,43,0.6)] transition-all duration-300 group"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 group-hover:text-white transition-colors" />
          </button>

          <div 
            className="w-full overflow-hidden mask-edges px-4 md:px-12 lg:px-20"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={() => setIsManualScrolling(true)}
            onTouchEnd={() => setTimeout(() => setIsManualScrolling(false), 1000)}
          >
            <style>{`
              .mask-edges {
                mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
              }
            `}</style>

            <div 
              ref={scrollRef}
              className="flex gap-6 py-4 overflow-x-auto overflow-y-hidden w-full [&::-webkit-scrollbar]:hidden"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {duplicatedTestimonials.map((t, i) => (
                <div 
                  key={i}
                  className="shrink-0 w-[280px] sm:w-[320px] md:w-[380px] bg-[#111]/50 p-6 md:p-8 border border-white/5 relative hover:-translate-y-1 hover:bg-[#111] hover:border-[#d95a2b]/30 transition-all duration-500 hover:shadow-[0_10px_30px_-10px_rgba(217,90,43,0.15)] flex flex-col justify-between rounded-sm cursor-default"
                >
                  <Quote className="text-white/10 w-8 h-8 md:w-10 md:h-10 absolute top-6 right-6 transition-colors duration-500" />
                  <div className="mb-6 md:mb-8 text-left">
                    <div className="flex gap-1 mb-4 md:mb-5 text-[#d95a2b]">
                      {[...Array(5)].map((_, j) => (
                        <svg key={j} className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <h3 className="font-bold font-display text-base md:text-xl mb-3 text-white">"{t.title}"</h3>
                    <p className="text-white/60 font-light italic leading-relaxed text-sm md:text-base">
                      "{t.quote}"
                    </p>
                  </div>
                  <div className="mt-auto pt-4 md:pt-5 border-t border-white/10 text-left">
                    <span className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-white/50">{t.author}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={handleNext}
            className="absolute right-0 md:-right-6 lg:right-0 z-30 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white border border-white/10 hover:border-[#d95a2b] hover:shadow-[0_0_15px_rgba(217,90,43,0.6)] transition-all duration-300 group"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6 group-hover:text-white transition-colors" />
          </button>
        </div>
      </div>
    </section>
  );
}
