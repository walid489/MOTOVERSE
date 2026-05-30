import { motion, useScroll, useTransform, useSpring, useMotionValue } from "motion/react";
import { useEffect, useRef } from "react";

const SplitText = ({ text, className = "" }: { text: string; className?: string }) => {
  return (
    <span className={`inline-block ${className}`}>
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          variants={{
            hidden: { opacity: 0, y: 50, rotateX: -90, scale: 0.8 },
            visible: { 
              opacity: 1, 
              y: 0, 
              rotateX: 0,
              scale: 1,
              transition: { duration: 0.8, ease: "easeOut", type: "spring", bounce: 0.4 } 
            }
          }}
          className="inline-block origin-bottom"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
};

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothMouseX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const moveX = useTransform(smoothMouseX, [0, window.innerWidth], [-30, 30]);
  const moveY = useTransform(smoothMouseY, [0, window.innerHeight], [-30, 30]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yBike = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Framer motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.2 }
    }
  };

  const textRevealVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <section 
      ref={containerRef} 
      id="home"
      className="relative h-[100svh] w-full flex items-center overflow-hidden bg-[#050505] pt-16 md:pt-20 perspective-1000"
    >
      {/* Animated Subtle Background - Optimized for mobile */}
      <motion.div 
        style={{ y: yBg, x: moveX }} 
        className="absolute inset-0 z-0 opacity-30 pointer-events-none transform-gpu"
      >
        <div className="absolute top-[20%] -left-[10%] w-64 h-64 md:w-96 md:h-96 bg-red-900/40 rounded-full blur-[80px] md:blur-[120px] mix-blend-screen" />
        <div className="absolute top-[40%] md:bottom-[20%] md:top-auto -right-[10%] md:right-[10%] w-64 h-64 md:w-[30rem] md:h-[30rem] bg-zinc-800/60 rounded-full blur-[80px] md:blur-[150px] mix-blend-screen" />
      </motion.div>

      {/* Main Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
      >
        {/* Left: Typography */}
        <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1 mt-8 lg:mt-0">
          <motion.div variants={textRevealVariants} className="overflow-hidden">
            <h2 className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-red-600 font-bold mb-4 block">
              The New Standard / 2024
            </h2>
          </motion.div>
          
          <div className="mb-4 md:mb-6 flex flex-col perspective-1000">
            <motion.div className="overflow-hidden mix-blend-difference z-20">
              <h1 className="text-6xl md:text-[100px] xl:text-[140px] leading-[0.8] font-black tracking-tighter uppercase text-[#F5F5F5] flex flex-wrap">
                <SplitText text="V-01" />
              </h1>
            </motion.div>
            <motion.div className="overflow-hidden mix-blend-difference z-20">
              <h1 className="text-6xl md:text-[100px] xl:text-[140px] leading-[0.8] font-black tracking-tighter uppercase text-transparent stroke-text px-1 flex flex-wrap">
                <SplitText text="PHANTOM" />
              </h1>
            </motion.div>
          </div>

          <motion.div variants={textRevealVariants} className="overflow-hidden">
            <p className="max-w-md text-sm md:text-base text-gray-400 leading-relaxed font-light mb-8 md:mb-10">
              Engineered for the elite. The Phantom V-01 combines a carbon-fiber exoskeleton with a high-torque electric pulse heart.
            </p>
          </motion.div>
          
          <motion.div variants={textRevealVariants} className="flex flex-wrap items-center gap-6 md:gap-8">
            <button className="px-8 py-4 md:px-10 md:py-5 bg-red-600 hover:bg-red-700 hover:scale-105 shadow-[0_0_20px_rgba(220,38,38,0.0)] hover:shadow-[0_0_30px_rgba(220,38,38,0.4)] text-white text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold skew-x-[-15deg] transition-all duration-300 group overflow-hidden relative">
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-shimmer skew-x-[15deg]"></span>
              <span className="skew-x-[15deg] block relative z-10 scale-95 group-hover:scale-100 transition-transform">Configure Yours</span>
            </button>
            <div className="flex flex-col text-left">
              <span className="text-[8px] md:text-[9px] uppercase tracking-widest text-gray-500">Starting at</span>
              <span className="text-lg md:text-xl font-medium tracking-tight font-mono text-[#F5F5F5]">$84,200</span>
            </div>
          </motion.div>
        </div>

        {/* Right: Silhouette/Abstract UI */}
        <motion.div 
          style={{ y: yBike, x: useTransform(smoothMouseX, [0, window.innerWidth], [15, -15]), rotateY: useTransform(smoothMouseX, [0, window.innerWidth], [5, -5]), rotateX: useTransform(smoothMouseY, [0, window.innerHeight], [-5, 5]) }}
          variants={{
            hidden: { opacity: 0, x: 100, scale: 0.9 },
            visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 1.2, ease: "easeOut", delay: 0.5 } }
          }}
          className="lg:col-span-5 flex items-center justify-center relative order-1 lg:order-2 transform-style-3d"
        >
          {/* Abstract Motorcycle Shape / Image Container */}
          <div className="w-full max-w-[400px] lg:max-w-none aspect-[4/3] lg:aspect-auto lg:h-[500px] bg-gradient-to-tr from-zinc-900 to-zinc-800 rounded-[30px] lg:rounded-[60px] relative overflow-hidden shadow-2xl border border-white/5 group transform transition-transform duration-700">
             
             {/* Actual Bike Image (Blended) */}
             <motion.img 
               animate={{ scale: [1, 1.05, 1], y: [0, -10, 0] }}
               transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
               src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=1200&ixlib=rb-4.0.3" 
               alt="Phantom V-01 Concept"
               loading="eager"
               className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50 lg:opacity-60 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700 grayscale"
             />

             {/* SVG overlay mimicking aerodynamics */}
             <svg className="absolute bottom-0 right-0 w-[120%] lg:w-[140%] h-auto opacity-20 transform translate-x-5 lg:translate-x-10 translate-y-10 group-hover:translate-x-2 lg:group-hover:translate-x-5 transition-transform duration-700 pointer-events-none" viewBox="0 0 200 100" fill="white">
                <path d="M20,80 Q50,20 100,20 L150,20 Q180,20 180,80 L180,85 L20,85 Z" />
                <circle cx="45" cy="75" r="20" fill="none" stroke="white" strokeWidth="2" />
                <circle cx="155" cy="75" r="20" fill="none" stroke="white" strokeWidth="2" />
             </svg>
             
             {/* Stats Overlay */}
             <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-10 bg-gradient-to-t from-black via-black/40 to-transparent">
                <div className="flex justify-between items-end">
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 0.8 }}
                  >
                    <div className="text-[9px] md:text-[10px] text-gray-400 uppercase tracking-widest mb-1 font-bold">Aerodynamics</div>
                    <div className="text-2xl md:text-3xl font-black italic tracking-tighter text-white">0.22 <span className="text-xs md:text-sm font-normal opacity-50 not-italic">Cd</span></div>
                  </motion.div>
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "6rem" }}
                    transition={{ delay: 1.7, duration: 1, ease: "circOut" }}
                    className="h-1 bg-white/20 rounded-full overflow-hidden hidden sm:block md:w-32"
                  >
                     <motion.div 
                       initial={{ x: "-100%" }}
                       animate={{ x: "0%" }}
                       transition={{ delay: 2.2, duration: 1.5, ease: "easeOut" }}
                       className="w-[75%] h-full bg-red-600"
                     />
                  </motion.div>
                </div>
             </div>
          </div>
          
          {/* Parallax Floating Badge */}
          <motion.div 
            animate={{ 
              y: [-15, 15, -15],
              rotate: [12, 18, 12],
              scale: [1, 1.05, 1]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-4 -right-2 md:-top-6 md:-right-6 lg:-top-8 lg:-right-8 w-20 h-20 md:w-24 md:h-24 mx-auto lg:mx-0 lg:w-32 lg:h-32 bg-[#050505]/90 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(220,38,38,0.2)] z-30"
          >
            <span className="text-[7px] md:text-[8px] lg:text-[10px] uppercase tracking-[0.1em] lg:tracking-tighter font-bold text-center leading-tight">
              Limited<br/>Edition<br/><span className="text-red-500">01/50</span>
            </span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Side Labels (Desktop Only) */}
      <motion.div 
        style={{ opacity: opacityText }}
        className="hidden xl:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col items-center space-y-24 opacity-40 z-20 mix-blend-difference"
      >
        <div className="rotate-90 text-[9px] uppercase tracking-[0.5em] origin-center w-max hover:text-red-500 transition-colors cursor-pointer font-bold hover:scale-110">Instagram</div>
        <div className="rotate-90 text-[9px] uppercase tracking-[0.5em] origin-center w-max hover:text-red-500 transition-colors cursor-pointer font-bold hover:scale-110">Youtube</div>
        <div className="rotate-90 text-[9px] uppercase tracking-[0.5em] origin-center w-max hover:text-red-500 transition-colors cursor-pointer font-bold hover:scale-110">Twitter</div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 12, 0], opacity: [0.3, 1, 0.3] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20 mix-blend-difference cursor-pointer"
        onClick={() => document.getElementById("bikes")?.scrollIntoView({ behavior: 'smooth' })}
      >
        <div className="w-[1px] h-8 md:h-12 bg-gradient-to-b from-[#F5F5F5] to-transparent" />
        <span className="font-mono text-[7px] md:text-[8px] tracking-[0.3em] uppercase hover:text-red-500 transition-colors">Scroll</span>
      </motion.div>

    </section>
  );
}
