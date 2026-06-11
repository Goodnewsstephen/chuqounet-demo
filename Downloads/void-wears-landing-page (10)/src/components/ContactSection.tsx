import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { motion } from "motion/react";

export function ContactSection() {
  const customEasing = [0.16, 1, 0.3, 1];

  return (
    <section className="w-full bg-[#1A1A1A] py-20 px-4 md:px-12 font-body text-white">
      <div className="max-w-5xl mx-auto flex flex-col gap-12">
        <div className="text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: customEasing }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-white/90">Send Us a Message</h2>
            <p className="text-white/70 text-base font-light max-w-2xl mx-auto">Need a quote, customization details, pricing information, or assistance with your order? Fill out the form below and our team will get back to you as soon as possible.</p>
          </motion.div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-stretch">
          {/* Left Column - Info Cards */}
          <div className="flex flex-col gap-6 lg:w-[35%]">
            {/* Address */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: customEasing, delay: 0.1 }}
              className="bg-[#242424] border border-white/5 rounded-xl p-6 flex flex-row items-center gap-6 group hover:border-[#d95a2b]/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-[#352528] flex items-center justify-center flex-shrink-0 group-hover:bg-[#d95a2b]/20 transition-colors cursor-pointer">
                <MapPin className="text-[#d95a2b] w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1 text-left">
                <h3 className="text-white font-semibold text-lg tracking-wide m-0 leading-none">Address</h3>
                <p className="text-white/70 text-sm font-normal m-0 mt-1 cursor-pointer hover:text-white transition-colors">C20 Mile one market opposite police station Ikwerre road</p>
              </div>
            </motion.div>

            {/* Call Me */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: customEasing, delay: 0.2 }}
              className="bg-[#242424] border border-white/5 rounded-xl p-6 flex flex-row items-center gap-6 group hover:border-[#d95a2b]/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-[#352528] flex items-center justify-center flex-shrink-0 group-hover:bg-[#d95a2b]/20 transition-colors">
                <Phone className="text-[#d95a2b] w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1 text-left">
                <h3 className="text-white font-semibold text-lg tracking-wide m-0 leading-none">Call Me</h3>
                <p className="text-white/70 text-sm font-normal m-0 mt-1 cursor-pointer hover:text-white transition-colors">+234 703 817 4666</p>
              </div>
            </motion.div>

            {/* Email Me */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: customEasing, delay: 0.3 }}
              className="bg-[#242424] border border-white/5 rounded-xl p-6 flex flex-row items-center gap-6 group hover:border-[#d95a2b]/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-[#352528] flex items-center justify-center flex-shrink-0 group-hover:bg-[#d95a2b]/20 transition-colors">
                <Mail className="text-[#d95a2b] w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1 text-left">
                <h3 className="text-white font-semibold text-lg tracking-wide m-0 leading-none">Email Us</h3>
                <p className="text-white/70 text-sm font-normal m-0 mt-1 cursor-pointer hover:text-white transition-colors">
                   <a href="mailto:chuqonetglobalservceslimited@gmail.com" className="hover:text-white transition-colors break-all">
                       chuqonetglobalservceslimited@gmail.com
                   </a>
                </p>
              </div>
            </motion.div>

            {/* WhatsApp Me */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: customEasing, delay: 0.4 }}
              className="bg-[#242424] border border-[#25D366]/20 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6 group hover:border-[#25D366]/40 transition-colors flex-1"
            >
              <div className="w-12 h-12 rounded-full bg-[#25D366]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#25D366]/20 transition-colors">
                <MessageCircle className="text-[#25D366] w-5 h-5" />
              </div>
              <div className="flex flex-col gap-2 text-left flex-1 w-full">
                <h3 className="text-white font-semibold text-lg tracking-wide m-0 leading-none">Order via WhatsApp</h3>
                <p className="text-white/70 text-sm font-normal m-0 mb-1 leading-tight">
                  Quick response and instant orders.
                </p>
                <motion.a 
                  href="https://wa.me/2347038174666?text=Hello,%20I%20would%20like%20to%20inquire%20about%20your%20polo%20shirts%20and%20request%20pricing%20information.%20Please%20assist%20me%20with%20the%20available%20options.%20Thank%20you." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  animate={{ scale: [1, 1.03, 1] }}
                  transition={{ duration: 1, ease: "easeInOut", repeat: Infinity, repeatDelay: 7 }}
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-xs rounded-lg transition-colors w-max"
                >
                  Chat on WhatsApp
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:w-[65%] flex flex-col items-stretch">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: customEasing, delay: 0.3 }}
              className="bg-[#242424] border border-white/5 rounded-xl p-8 lg:p-10 w-full h-full flex flex-col justify-center"
            >
              <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="flex-1 flex flex-col gap-2">
                    <label htmlFor="name" className="text-white/80 text-sm font-medium">Your Name</label>
                    <input 
                      id="name"
                      type="text" 
                      className="w-full bg-transparent border border-white/10 rounded-md p-4 text-white focus:border-[#d95a2b] outline-none transition-colors text-sm"
                    />
                  </div>
                  <div className="flex-1 flex flex-col gap-2">
                    <label htmlFor="email" className="text-white/80 text-sm font-medium">Your Email</label>
                    <input 
                      id="email"
                      type="email" 
                      className="w-full bg-transparent border border-white/10 rounded-md p-4 text-white focus:border-[#d95a2b] outline-none transition-colors text-sm"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="text-white/80 text-sm font-medium">Subject</label>
                  <input 
                    id="subject"
                    type="text" 
                    className="w-full bg-transparent border border-white/10 rounded-md p-4 text-white focus:border-[#d95a2b] outline-none transition-colors text-sm"
                  />
                </div>
                <div className="flex flex-col gap-2 flex-1">
                  <label htmlFor="message" className="text-white/80 text-sm font-medium">Message</label>
                  <textarea 
                    id="message"
                    className="w-full bg-transparent border border-white/10 rounded-md p-4 text-white focus:border-[#d95a2b] outline-none transition-colors resize-none text-sm h-full min-h-[160px]"
                  ></textarea>
                </div>
                
                <div className="flex justify-center md:justify-center mt-2">
                  <button className="px-10 py-3.5 bg-[#d95a2b] hover:bg-[#e26a3f] hover:shadow-[0_0_15px_rgba(217,90,43,0.3)] text-white font-semibold rounded-md transition-all shadow-sm w-full md:w-auto md:min-w-[200px]">
                    Send Message
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

