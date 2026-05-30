import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const BRANDS = [
  "Yamaha",
  "Honda",
  "Suzuki",
  "KTM",
  "Kawasaki",
  "BMW"
];

export default function Brands() {
  const containerRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        itemsRef.current,
        { opacity: 0, scale: 0.9, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="brands" className="py-24 md:py-32 w-full mx-auto relative overflow-hidden bg-[#050505]" ref={containerRef}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="mb-12 md:mb-20 px-6 lg:px-12 w-full max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6 }}
        >
          <h2 className="text-[10px] uppercase tracking-[0.5em] text-red-600 font-bold mb-4 block">
            Partnered Excellence
          </h2>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic text-[#F5F5F5]">
            GLOBAL <span className="text-transparent stroke-text px-1">BRANDS</span>
          </h2>
        </motion.div>
      </div>

      <div className="px-6 lg:px-12 w-full max-w-7xl mx-auto">
        <div 
          className="grid grid-cols-2 lg:grid-cols-6 gap-px border border-white/5 bg-white/5 w-full"
        >
          {BRANDS.map((brand, index) => (
            <div 
              key={brand}
              ref={el => itemsRef.current[index] = el}
              className="bg-[#050505] aspect-[3/2] lg:aspect-auto lg:h-40 flex items-center justify-center p-6 group cursor-pointer relative overflow-hidden"
            >
              {/* Hover Background Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/0 via-red-600/0 to-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[inset_0_0_20px_rgba(220,38,38,0.1)]" />
              
              {/* Animated Borders */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-red-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-red-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-right delay-75" />
              <div className="absolute top-0 left-0 w-[1px] h-full bg-red-600 scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-bottom delay-150" />
              <div className="absolute top-0 right-0 w-[1px] h-full bg-red-600 scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top delay-75" />
              
              {/* Brand Name Typography */}
              <span className="text-sm md:text-base font-black italic tracking-[0.25em] uppercase text-[#F5F5F5]/30 group-hover:text-[#F5F5F5] group-hover:scale-110 transition-all duration-500 z-10">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
