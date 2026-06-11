import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Do you offer custom branding for businesses?",
    answer: "Yes, we specialize in custom embroidery and high-quality screen printing for businesses, schools, and organizations. We can customize polo shirts with your logo and unique design specifications."
  },
  {
    question: "Is there a minimum order quantity for bulk orders?",
    answer: "Our minimum order quantity for custom branded bulk orders depends on the specific design and printing method. Please contact us for a detailed quote based on your requirements."
  },
  {
    question: "How long does delivery take?",
    answer: "Standard delivery for unbranded polo shirts typically takes 3-5 business days within Nigeria. For custom branded orders, delivery usually takes 7-14 business days depending on the quantity and design complexity."
  },
  {
    question: "Do you deliver nationwide in Nigeria?",
    answer: "Yes, we deliver to all 36 states in Nigeria. Delivery fees may vary depending on your location and the size of your order."
  },
  {
    question: "Can I request a sample before placing a large order?",
    answer: "Yes, we can provide a sample polo shirt so you can verify the fabric quality, color, and fit before committing to a larger order."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 px-6 md:px-12 max-w-4xl mx-auto w-full">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-display uppercase tracking-wider text-white mb-4">
          Frequently Asked <span className="text-[#d95a2b]">Questions</span>
        </h2>
        <p className="text-white/60 font-light max-w-2xl mx-auto">
          Here are some of the most common questions we get about our premium polo shirts and custom orders.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div 
              key={index} 
              className="border border-white/10 bg-[#111]/30 rounded-lg overflow-hidden transition-colors hover:border-[#d95a2b]/30"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full flex items-center justify-between p-5 md:p-6 text-left cursor-pointer focus:outline-none"
              >
                <span className="font-semibold text-white/90 pr-4">{faq.question}</span>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-[#d95a2b]" />
                </motion.div>
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-5 md:p-6 pt-0 text-white/60 font-light leading-relaxed border-t border-white/5">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
