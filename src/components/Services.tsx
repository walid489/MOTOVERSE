import { motion } from "motion/react";
import { Wrench, Zap, HandCoins, Shield, Headset, PenTool } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  { icon: Zap, title: "Test Ride Booking", desc: "Experience the thrill before you commit. Schedule exclusive track or street test rides." },
  { icon: HandCoins, title: "Bike Financing", desc: "Flexible, premium financing options tailored to your individual portfolio." },
  { icon: Wrench, title: "Maintenance Service", desc: "White-glove maintenance by factory-certified hyper-sport technicians." },
  { icon: PenTool, title: "Spare Parts", desc: "Access to an exclusive catalog of OEM and performance aftermarket parts." },
  { icon: Shield, title: "Insurance Support", desc: "Comprehensive protection plans designed specifically for high-performance machines." },
  { icon: Headset, title: "Customer Support", desc: "24/7 global concierge service for all your MotoVerse inquiries." }
];

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="py-24 md:py-32 w-full mx-auto relative overflow-hidden bg-[#0a0a0a]" ref={containerRef}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="mb-12 md:mb-20 px-6 lg:px-12 w-full max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6 }}
        >
          <h2 className="text-[10px] uppercase tracking-[0.5em] text-red-600 font-bold mb-4 block">
            Beyond the Machine
          </h2>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic text-[#F5F5F5]">
            PREMIUM <span className="text-transparent stroke-text px-1">SERVICES</span>
          </h2>
        </motion.div>
      </div>

      <div className="px-6 lg:px-12 w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5">
          {SERVICES.map((srv, index) => (
            <div 
              key={index}
              ref={el => cardsRef.current[index] = el}
              className="bg-[#111] p-10 group relative overflow-hidden hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_10px_30px_rgba(220,38,38,0.1)] transition-all duration-500 hover:z-10"
            >
              <div className="absolute inset-0 bg-red-600/0 group-hover:bg-red-600/5 transition-colors duration-500 pointer-events-none" />
              
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="mb-8 p-4 bg-[#050505] w-fit rounded-full border border-white/5 group-hover:border-red-600/50 transition-colors duration-500 relative">
                <div className="absolute inset-0 bg-red-600/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
                <srv.icon size={24} className="text-red-600 relative z-10" />
              </div>
              
              <h3 className="text-xl font-black italic tracking-tighter uppercase text-[#F5F5F5] mb-4 group-hover:text-red-500 transition-colors">
                {srv.title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {srv.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
