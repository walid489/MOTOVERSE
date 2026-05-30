import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageCircle, ArrowUpRight } from "lucide-react";
import { useState, FormEvent, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !leftColRef.current || !rightColRef.current) return;

    const ctx = gsap.context(() => {
      // Left Column elements
      gsap.fromTo(
        leftColRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: leftColRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          }
        }
      );

      // Right Column map and socials
      gsap.fromTo(
        rightColRef.current.children,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rightColRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          }
        }
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setTimeout(() => setIsSent(false), 5000);
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 md:py-32 w-full mx-auto relative overflow-hidden bg-[#050505]" ref={containerRef}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="px-6 lg:px-12 w-full max-w-7xl mx-auto">
        <div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24"
        >
          {/* Left Column - Contact Info & Form */}
          <div className="flex flex-col" ref={leftColRef}>
            <div className="mb-12">
              <h2 className="text-[10px] uppercase tracking-[0.5em] text-red-600 font-bold mb-4 block">
                Get in Touch
              </h2>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic text-[#F5F5F5] mb-6">
                GLOBAL <span className="text-transparent stroke-text px-1">CONCIERGE</span>
              </h2>
              <p className="text-gray-400 text-sm max-w-md leading-relaxed">
                Connect with our dedicated MotoVerse specialists for inquiries, exclusive allocations, or to schedule a private viewing.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
              <div>
                <div className="flex items-center gap-3 mb-3 text-[#F5F5F5]">
                  <MapPin size={18} className="text-red-600" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Headquarters</span>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed font-mono">
                  100 Apex Avenue<br />
                  Silicon Valley, CA 94025
                </p>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-3 text-[#F5F5F5]">
                  <Phone size={18} className="text-red-600" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Direct Line</span>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed font-mono">
                  +1 (800) MTO-VRSE<br />
                  <span className="text-[10px]">Mon-Fri, 9am - 6pm PST</span>
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="relative group">
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-transparent border-b border-white/20 py-4 text-sm text-white focus:outline-none focus:border-red-600 transition-colors peer"
                    placeholder=" "
                  />
                  <label className="absolute left-0 top-4 text-xs tracking-widest uppercase text-gray-500 transition-all peer-focus:-translate-y-6 peer-focus:text-[10px] peer-focus:text-red-600 peer-[&:not(:placeholder-shown)]:-translate-y-6 peer-[&:not(:placeholder-shown)]:text-[10px]">
                    Full Name
                  </label>
                </div>
                <div className="relative group">
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-transparent border-b border-white/20 py-4 text-sm text-white focus:outline-none focus:border-red-600 transition-colors peer"
                    placeholder=" "
                  />
                  <label className="absolute left-0 top-4 text-xs tracking-widest uppercase text-gray-500 transition-all peer-focus:-translate-y-6 peer-focus:text-[10px] peer-focus:text-red-600 peer-[&:not(:placeholder-shown)]:-translate-y-6 peer-[&:not(:placeholder-shown)]:text-[10px]">
                    Email Address
                  </label>
                </div>
              </div>
              <div className="relative group mt-4">
                <textarea 
                  required
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-transparent border-b border-white/20 py-4 text-sm text-white focus:outline-none focus:border-red-600 transition-colors peer resize-none"
                  placeholder=" "
                />
                <label className="absolute left-0 top-4 text-xs tracking-widest uppercase text-gray-500 transition-all peer-focus:-translate-y-6 peer-focus:text-[10px] peer-focus:text-red-600 peer-[&:not(:placeholder-shown)]:-translate-y-6 peer-[&:not(:placeholder-shown)]:text-[10px]">
                  Your Message
                </label>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-6 mt-4">
                <button 
                  type="submit"
                  disabled={isSubmitting || isSent}
                  className="w-full sm:w-auto px-10 py-5 bg-red-600 hover:bg-red-700 disabled:bg-gray-800 disabled:text-gray-500 text-white text-[10px] uppercase tracking-[0.2em] font-bold skew-x-[-15deg] transition-all duration-300 group relative overflow-hidden hover:-translate-y-1 hover:scale-105 hover:shadow-[0_10px_20px_rgba(220,38,38,0.3)]"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer skew-x-[15deg]"></span>
                  <span className="skew-x-[15deg] block relative z-10 flex items-center justify-center gap-2 group-hover:scale-95 transition-transform">
                    {isSubmitting ? "Sending..." : isSent ? "Message Sent" : "Transmit Inquiry"}
                    {!isSubmitting && !isSent && <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                  </span>
                </button>
                
                <a 
                  href="https://wa.me/1234567890" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 hover:text-[#25D366] transition-colors group"
                >
                  <MessageCircle size={18} className="group-hover:scale-110 transition-transform" />
                  WhatsApp Us
                </a>
              </div>
            </form>
          </div>

          {/* Right Column - Map & Socials */}
          <div className="flex flex-col gap-8 h-full" ref={rightColRef}>
            {/* Map Container */}
            <div className="w-full h-80 lg:h-[500px] border border-white/5 bg-[#0A0A0A] relative overflow-hidden group">
              <div className="absolute inset-0 bg-red-600/5 mix-blend-overlay z-10 pointer-events-none group-hover:bg-transparent transition-colors duration-700" />
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100940.17087754528!2d-122.43398918451717!3d37.757679173877994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1714491974776!5m2!1sen!2sus" 
                className="w-full h-full grayscale opacity-60 invert contrast-125 filter group-hover:grayscale-0 group-hover:opacity-100 group-hover:invert-0 transition-all duration-1000"
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="MotoVerse Location"
              />
              
              {/* Location Overlay */}
              <div className="absolute bottom-6 left-6 right-6 z-20 flex justify-between items-end pointer-events-none">
                 <div className="bg-[#050505]/90 backdrop-blur-md border border-white/10 p-4">
                    <span className="block text-[8px] uppercase tracking-widest text-red-500 mb-1 font-bold">Location</span>
                    <span className="font-mono text-sm tracking-tight text-[#F5F5F5]">37°46'29.0"N 122°25'09.8"W</span>
                 </div>
              </div>
            </div>

            {/* Social Links Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/5">
              {['Instagram', 'Twitter', 'YouTube', 'LinkedIn'].map((social) => (
                <a key={social} href="#" aria-label={`Follow us on ${social}`} className="bg-[#050505] p-6 flex flex-col items-center justify-center gap-3 group relative overflow-hidden">
                  <div className="absolute inset-0 bg-red-600/0 group-hover:bg-red-600/10 transition-colors duration-500" />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 group-hover:text-[#F5F5F5] font-bold transition-colors relative z-10">{social}</span>
                  <ArrowUpRight size={14} className="text-gray-600 group-hover:text-red-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all relative z-10" />
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
