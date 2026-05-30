import { motion } from "motion/react";
import { SHOWCASE_MOTOS } from "../data";
import { ArrowUpRight } from "lucide-react";
import { Motorcycle } from "../types";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface FeaturedBikesProps {
  onBikeClick: (bike: Motorcycle) => void;
}

export default function FeaturedBikes({ onBikeClick }: FeaturedBikesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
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
    <section id="bikes" className="py-24 md:py-32 w-full mx-auto relative overflow-hidden bg-[#050505]" ref={containerRef}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="mb-12 md:mb-20 px-6 lg:px-12 w-full max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6 }}
        >
           <h2 className="text-[10px] uppercase tracking-[0.5em] text-red-600 font-bold mb-4 block">
            The Pinnacle
          </h2>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic text-[#F5F5F5]">
            FEATURED <span className="text-transparent stroke-text px-1">BIKES</span>
          </h2>
        </motion.div>
        <button className="hidden md:flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400 hover:text-red-500 transition-colors group pb-2">
          View All Models
          <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>

      <div 
        className="w-full flex gap-6 overflow-x-auto pb-16 snap-x snap-mandatory pt-8 px-6 lg:px-12 scrollbar-hide"
      >
        {SHOWCASE_MOTOS.map((moto, index) => (
          <div 
            ref={el => cardsRef.current[index] = el}
            key={moto.id}
            className="snap-center shrink-0 w-[85vw] md:w-[420px] bg-[#0A0A0A] border border-white/5 group hover:-translate-y-4 hover:shadow-[0_20px_40px_-20px_rgba(220,38,38,0.3)] transition-all duration-500 relative flex flex-col"
          >
             {/* Glow Effect */}
             <div className="absolute inset-0 bg-red-600/0 group-hover:bg-red-600/5 transition-colors duration-500 pointer-events-none" />

             {/* Image Container with Smooth Scale */}
             <div className="aspect-[4/3] overflow-hidden relative bg-[#111]">
                <img 
                  src={moto.imageUrl} 
                  alt={moto.name} 
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700 grayscale group-hover:grayscale-0"
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="text-[10px] uppercase tracking-widest text-[#F5F5F5] bg-black/60 backdrop-blur-md border border-white/10 px-4 py-2 font-bold">
                    {moto.price}
                  </span>
                </div>
             </div>

             {/* Content */}
             <div className="p-8 flex-1 flex flex-col relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.3em] text-red-600 font-bold block mb-2">{moto.category}</span>
                    <h3 className="text-3xl font-black italic tracking-tighter uppercase text-[#F5F5F5]">{moto.name}</h3>
                  </div>
                  <div className="text-6xl font-black italic text-white/5 leading-none -mt-4">
                    0{index + 1}
                  </div>
                </div>

                <div className="mt-auto grid grid-cols-2 gap-y-6 gap-x-4">
                  <div>
                    <div className="text-[8px] uppercase tracking-widest text-gray-500 mb-1">Engine</div>
                    <div className="text-xs md:text-sm font-bold text-[#F5F5F5] tracking-tight">{moto.specs.engine || moto.specs.power}</div>
                  </div>
                  <div>
                    <div className="text-[8px] uppercase tracking-widest text-gray-500 mb-1">Top Speed</div>
                    <div className="text-xs md:text-sm font-bold text-[#F5F5F5] tracking-tight">{moto.specs.topSpeed}</div>
                  </div>
                  <div>
                    <div className="text-[8px] uppercase tracking-widest text-gray-500 mb-1">Capacity</div>
                    <div className="text-xs md:text-sm font-bold text-[#F5F5F5] tracking-tight">{moto.specs.fuelCapacity || "N/A"}</div>
                  </div>
                  <div>
                    <div className="text-[8px] uppercase tracking-widest text-gray-500 mb-1">Power</div>
                    <div className="text-xs md:text-sm font-bold text-[#F5F5F5] tracking-tight">{moto.specs.power}</div>
                  </div>
                </div>

                <button 
                  onClick={() => onBikeClick(moto)}
                  className="w-full mt-10 py-4 border border-white/10 text-[9px] uppercase tracking-[0.2em] font-bold text-gray-400 group-hover:text-white group-hover:bg-red-600 group-hover:border-red-600 skew-x-[-10deg] transition-all duration-300 relative overflow-hidden"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer skew-x-[10deg]"></span>
                  <span className="skew-x-[10deg] block relative z-10">Explore Specs</span>
                </button>
             </div>
          </div>
        ))}
        {/* Spacer for right scrolling margin on mobile */}
        <div className="snap-center shrink-0 w-2 md:w-6" />
      </div>

      <div className="flex md:hidden justify-center mt-4">
        <button className="flex items-center gap-2 text-[9px] uppercase tracking-[0.3em] font-bold text-gray-400 hover:text-red-500 transition-colors group">
          View All Models
          <ArrowUpRight size={12} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>
    </section>
  );
}
