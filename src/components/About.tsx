import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const textContentRef = useRef<HTMLDivElement>(null);
  
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    if (!containerRef.current || !imageContainerRef.current || !statsRef.current || !textContentRef.current) return;

    const ctx = gsap.context(() => {
      // Text Content Stagger Animation
      gsap.fromTo(
        textContentRef.current.children,
        { opacity: 0, y: 30 },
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

      // Image Container Reveal and Inner Image Scale (Parallax-ish scale)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: imageContainerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        }
      });

      tl.fromTo(
        imageContainerRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 1, ease: "power2.out" }
      ).fromTo(
        imageRef.current,
        { scale: 1.2 },
        { scale: 1, duration: 1.5, ease: "power2.out" },
        "<"
      );

      // Stats Counter Trigger
      ScrollTrigger.create({
        trigger: statsRef.current,
        start: "top 85%",
        onEnter: () => setStartCount(true),
      });
      
      // Stats Stagger Animation
      gsap.fromTo(
        statsRef.current.children,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          }
        }
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="py-24 md:py-32 w-full mx-auto relative overflow-hidden bg-[#050505]" ref={containerRef}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="px-6 lg:px-12 w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div className="flex flex-col">
            <div ref={textContentRef}>
              <h2 className="text-[10px] uppercase tracking-[0.5em] text-red-600 font-bold mb-4 block">
                Our Legacy
              </h2>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic text-[#F5F5F5] mb-8">
                ENGINEERED <span className="text-transparent stroke-text px-1">FOR APEX</span>
              </h2>
              
              <div className="space-y-6 text-sm text-gray-400 leading-relaxed">
                <p>
                  MotoVerse was forged in the fires of competitive racing and refined on the world's most demanding roads. We don't just sell motorcycles; we curate an experience of pure adrenaline and mechanical perfection.
                </p>
                <p>
                  Our mission is to push the boundaries of what's possible on two wheels. Partnering with elite European and Japanese manufacturers, we bring bespoke hyper-sports and luxury cruisers to those who demand the extraordinary.
                </p>
                <p className="pl-4 border-l-2 border-red-600 font-medium text-gray-300 italic">
                  "We believe that the intersection of extreme performance and striking aesthetics is where true masterpieces are born."
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-white/5" ref={statsRef}>
              <div>
                <div className="text-4xl md:text-5xl font-black italic text-[#F5F5F5] mb-2 font-mono">
                  {startCount ? <Counter end={12} duration={2} /> : "0"}+
                </div>
                <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Years of Excellence</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-black italic text-[#F5F5F5] mb-2 font-mono">
                  {startCount ? <Counter end={2500} duration={2.5} /> : "0"}+
                </div>
                <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Machines Delivered</div>
              </div>
            </div>
          </div>

          <div 
            ref={imageContainerRef}
            className="w-full aspect-[4/5] md:aspect-square relative overflow-hidden border border-white/5 bg-[#0a0a0a] group"
          >
            <div className="absolute inset-0 bg-red-600/20 mix-blend-overlay z-10 pointer-events-none group-hover:bg-red-600/10 transition-colors duration-700" />
            <img 
              ref={imageRef}
              src="https://images.autox.com/uploads/2025/12/Royal-Enfield-Motoverse-1765437264813.webp" 
              alt="MotoVerse Legacy" 
              loading="lazy"
              className="w-full h-full object-cover grayscale opacity-80 group-hover:scale-110 group-hover:grayscale-0 transition-all duration-1000"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

// Simple Counter Component to animate numbers
const Counter = ({ end, duration }: { end: number, duration: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      
      // Easing out
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setCount(end); // Ensure we end exactly at 'end'
      }
    };
    
    animationFrameId = window.requestAnimationFrame(step);

    return () => window.cancelAnimationFrame(animationFrameId);
  }, [end, duration]);

  return <>{count}</>;
};
