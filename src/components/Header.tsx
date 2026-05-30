import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { NAV_LINKS } from "../data";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > 20) {
        setHasScrolled(true);
      } else {
        setHasScrolled(false);
      }

      if (currentScrollY > 100 && currentScrollY > lastScrollY && !isOpen) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);

      // Scroll Spy
      const sections = NAV_LINKS.map(link => link.href.substring(1));
      let currentActive = "home";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 3 && rect.bottom >= window.innerHeight / 3) {
            currentActive = section;
          }
        }
      }
      setActiveSection(currentActive);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, isOpen]);

  return (
    <motion.header 
      initial={{ y: 0 }}
      animate={{ y: isVisible ? 0 : "-100%" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        hasScrolled 
          ? "bg-[#050505]/80 backdrop-blur-md border-b border-white/5 py-4 shadow-2xl" 
          : "bg-gradient-to-b from-black/80 to-transparent py-6"
      }`}
    >
      <div className="w-full flex items-center justify-between px-6 lg:px-12">
        <a href="#home" className="flex items-center group relative z-50">
          <span className="text-2xl font-black tracking-tighter italic text-[#F5F5F5] group-hover:text-white transition-colors">MOTOVERSE</span>
          <span className="text-red-600 font-normal ml-0.5 text-3xl leading-none group-hover:text-red-500 transition-colors">.</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              className={`relative text-[10px] uppercase tracking-[0.3em] font-bold transition-all duration-300 py-2 group inline-block hover:-translate-y-1 hover:scale-110 ${
                activeSection === link.href.substring(1) ? "text-white" : "text-[#F5F5F5]/60 hover:text-[#F5F5F5]"
              }`}
            >
              {link.label}
              <span className={`absolute left-0 bottom-0 w-full h-[1px] bg-red-600 origin-left transition-transform duration-300 ease-out ${
                activeSection === link.href.substring(1) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
              }`}></span>
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <button className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[10px] uppercase tracking-[0.2em] font-bold skew-x-[-15deg] transition-all duration-300 hover:border-red-600 hover:shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:-translate-y-1 group">
            <span className="skew-x-[15deg] block group-hover:text-red-500 transition-colors group-hover:scale-110">Connect</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 relative z-50 group cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          <span className={`w-6 h-[2px] bg-[#F5F5F5] transition-all duration-300 ease-in-out absolute ${isOpen ? 'rotate-45 translate-y-0' : '-translate-y-1.5 group-hover:-translate-y-2'}`} />
          <span className={`w-6 h-[2px] bg-[#F5F5F5] transition-all duration-300 ease-in-out absolute ${isOpen ? 'opacity-0' : 'opacity-100'}`} />
          <span className={`w-6 h-[2px] bg-[#F5F5F5] transition-all duration-300 ease-in-out absolute ${isOpen ? '-rotate-45 translate-y-0' : 'translate-y-1.5 group-hover:translate-y-2'}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute top-full left-0 right-0 p-8 flex flex-col gap-6 md:hidden z-40 bg-[#050505]/95 backdrop-blur-xl border-b border-white/5 shadow-2xl h-screen"
          >
            <div className="flex flex-col gap-8 mt-8">
              {NAV_LINKS.map((link, index) => (
                <motion.a 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 + 0.1 }}
                  key={link.label} 
                  href={link.href} 
                  className="text-sm uppercase tracking-[0.4em] font-bold text-[#F5F5F5] hover:text-red-500 transition-colors flex items-center group relative w-max"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="w-0 h-[1px] bg-red-600 block absolute -left-6 group-hover:w-4 group-hover:-left-6 transition-all duration-300"></span>
                  {link.label}
                </motion.a>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-8 pt-8 border-t border-white/5"
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="w-full px-8 py-4 bg-red-600 hover:bg-red-700 text-white text-[10px] uppercase tracking-[0.2em] font-bold skew-x-[-15deg] transition-all"
              >
                <span className="skew-x-[15deg] block">Connect with Concierge</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
