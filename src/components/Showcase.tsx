import { useEffect, useRef } from "react";
import { SHOWCASE_MOTOS } from "../data";
import { ArrowRight, Zap, Gauge, Weight, Activity } from "lucide-react";
import { Motorcycle } from "../types";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ShowcaseProps {
  onBikeClick: (bike: Motorcycle) => void;
}

export default function Showcase({ onBikeClick }: ShowcaseProps) {
  const containerRef = useRef<HTMLElement>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      rowsRef.current.forEach((row, index) => {
        if (!row) return;
        
        // Ensure image and content animates with slight stagger
        const imagePart = row.querySelector('.showcase-image');
        const contentPart = row.querySelector('.showcase-content');

        gsap.fromTo(
          [imagePart, contentPart],
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 75%",
              toggleActions: "play none none reverse",
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="models" className="py-32 px-6 lg:px-12 w-full mx-auto" ref={containerRef}>
      <div className="mb-24">
        <h2 className="text-[10px] uppercase tracking-[0.5em] text-red-600 font-bold mb-4 block">
          Current Lineup
        </h2>
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic">
          THE <span className="text-transparent stroke-text px-1">COLLECTION</span>
        </h2>
      </div>

      <div className="flex flex-col gap-32">
        {SHOWCASE_MOTOS.map((moto, index) => (
          <div 
            key={moto.id}
            ref={el => rowsRef.current[index] = el}
            className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-16 items-center`}
          >
            {/* Image Side */}
            <div className="showcase-image w-full lg:w-3/5 relative group shrink-0">
              <div className="absolute inset-x-4 -inset-y-4 md:inset-x-8 md:-inset-y-8 bg-gradient-to-tr opacity-10 blur-2xl md:blur-3xl from-red-600 to-red-900 -z-10 group-hover:opacity-30 transition-opacity duration-700 transform-gpu" />
              <div className="overflow-hidden aspect-[4/3] md:aspect-[16/9] lg:aspect-[4/3] relative border border-white/5 bg-[#050505]">
                <img 
                  src={moto.imageUrl} 
                  alt={moto.name} 
                  loading="lazy"
                  className="w-full h-full object-cover mix-blend-lighten opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-1000 grayscale hover:grayscale-0"
                />
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                   <div className="font-black italic text-6xl md:text-[120px] leading-none opacity-20 text-[#F5F5F5] pointer-events-none tracking-tighter">
                     0{index + 1}
                   </div>
                </div>
              </div>
            </div>

            {/* Info Side */}
            <div className="showcase-content w-full lg:w-2/5 flex flex-col justify-center">
              <span className="text-[10px] uppercase tracking-[0.5em] text-red-600 font-bold mb-4 block">
                {moto.category} edition
              </span>
              <h3 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic mb-4">{moto.name}</h3>
              <p className="text-sm uppercase tracking-widest text-gray-500 mb-6">{moto.tagline}</p>
              <p className="text-sm text-gray-400 leading-relaxed mb-12">
                {moto.description}
              </p>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-px mb-12 border border-white/5 bg-white/5">
                <div className="bg-[#050505] p-6 flex flex-col justify-center">
                  <div className="text-[9px] uppercase tracking-widest text-gray-500 mb-2">Power</div>
                  <span className="text-2xl font-bold italic tracking-tighter">{moto.specs.power}</span>
                </div>
                <div className="bg-[#050505] p-6 flex flex-col justify-center">
                  <div className="text-[9px] uppercase tracking-widest text-gray-500 mb-2">Weight</div>
                  <span className="text-2xl font-bold italic tracking-tighter">{moto.specs.weight}</span>
                </div>
                <div className="bg-[#050505] p-6 flex flex-col justify-center">
                  <div className="text-[9px] uppercase tracking-widest text-gray-500 mb-2">0-100 km/h</div>
                  <span className="text-2xl font-bold italic tracking-tighter">{moto.specs.acceleration.split('in')[1]?.trim() || moto.specs.acceleration}</span>
                </div>
                <div className="bg-[#050505] p-6 flex flex-col justify-center">
                  <div className="text-[9px] uppercase tracking-widest text-gray-500 mb-2">Top Speed</div>
                  <span className="text-2xl font-bold italic tracking-tighter">{moto.specs.topSpeed}</span>
                </div>
              </div>

              <div className="flex items-center gap-8">
                 <button 
                  onClick={() => onBikeClick(moto)}
                  className="px-8 py-4 bg-red-600 hover:bg-red-700 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_10px_20px_rgba(220,38,38,0.3)] text-white text-[10px] uppercase tracking-[0.2em] font-bold skew-x-[-15deg] transition-all duration-300 shrink-0 group">
                    <span className="skew-x-[15deg] block flex items-center gap-2 group-hover:scale-95 transition-transform">Configure <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /></span>
                 </button>
                 <div className="flex flex-col">
                   <span className="text-[9px] uppercase tracking-widest text-gray-500">Starting at</span>
                   <span className="text-xl font-medium tracking-tight font-mono">{moto.price}</span>
                 </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
