import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Motorcycle } from "../types";
import { X, Check } from "lucide-react";

interface BikeDetailsProps {
  bike: Motorcycle;
  onClose: () => void;
  onTestRideClick?: () => void;
}

export default function BikeDetails({ bike, onClose, onTestRideClick }: BikeDetailsProps) {
  const [activeTab, setActiveTab] = useState<"specs" | "features">("specs");
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const images = bike.gallery || [bike.imageUrl];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-[#050505] overflow-y-auto"
    >
      <div className="min-h-screen relative flex flex-col">
        
        {/* Navigation Bar Fixed inside overlay */}
        <div className="sticky top-0 z-50 px-6 lg:px-12 py-6 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm pointer-events-none">
          <div className="flex items-center">
            <span className="text-2xl font-black tracking-tighter italic text-[#F5F5F5]">MOTOVERSE</span>
            <span className="text-red-600 font-normal ml-0.5 text-3xl leading-none">.</span>
          </div>
          <button 
            onClick={onClose}
            aria-label="Close details"
            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-black/50 backdrop-blur-md hover:bg-white/10 transition-colors pointer-events-auto"
          >
            <X size={20} className="text-[#F5F5F5]" />
          </button>
        </div>

        {/* Content Layout */}
        <div className="flex-1 w-full max-w-[1600px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 pt-8 pb-24">
          
          {/* Left Column - Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-6 relative">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full aspect-[4/3] md:aspect-[16/9] lg:aspect-[4/3] bg-[#0A0A0A] border border-white/5 overflow-hidden relative group"
            >
               <AnimatePresence mode="wait">
                 <motion.img 
                   key={activeImageIndex}
                   initial={{ opacity: 0, scale: 1.05 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0 }}
                   transition={{ duration: 0.6 }}
                   src={images[activeImageIndex]} 
                   alt={bike.name}
                   className="w-full h-full object-cover grayscale mix-blend-lighten opacity-80"
                 />
               </AnimatePresence>
            </motion.div>

            {/* Thumbnail Gallery */}
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setActiveImageIndex(i)}
                  aria-label={`View image ${i + 1} of ${bike.name}`}
                  className={`w-24 md:w-32 aspect-video shrink-0 bg-[#0A0A0A] border transition-all duration-300 overflow-hidden \${activeImageIndex === i ? 'border-red-600 opacity-100' : 'border-white/5 opacity-50 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover grayscale mix-blend-lighten" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="lg:col-span-5 flex flex-col">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
              <span className="text-[10px] uppercase tracking-[0.5em] text-red-600 font-bold mb-4 block">
                {bike.category} edition
              </span>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic text-[#F5F5F5] mb-2">{bike.name}</h1>
              <p className="text-sm uppercase tracking-widest text-gray-500 mb-8">{bike.tagline}</p>
              
              <div className="flex items-end gap-6 mb-12 pb-12 border-b border-white/5">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-gray-500 mb-2 block">Starting at</span>
                  <span className="text-4xl font-bold tracking-tight font-mono text-[#F5F5F5]">{bike.price}</span>
                </div>
                {bike.emiStartsAt && (
                  <div className="pb-1">
                    <span className="text-[9px] uppercase tracking-widest text-gray-500 mb-2 block">Estimated EMI</span>
                    <span className="text-xl font-medium tracking-tight text-[#F5F5F5]/70">{bike.emiStartsAt}</span>
                  </div>
                )}
              </div>

              {/* Tabs */}
              <div className="flex gap-8 mb-8 border-b border-white/5">
                <button 
                  onClick={() => setActiveTab("specs")}
                  className={`pb-4 text-[10px] uppercase tracking-[0.2em] font-bold transition-all relative \${activeTab === 'specs' ? 'text-red-500' : 'text-gray-500 hover:text-white'}`}
                >
                  Specifications
                  {activeTab === "specs" && (
                    <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-[2px] bg-red-600" />
                  )}
                </button>
                <button 
                  onClick={() => setActiveTab("features")}
                  className={`pb-4 text-[10px] uppercase tracking-[0.2em] font-bold transition-all relative \${activeTab === 'features' ? 'text-red-500' : 'text-gray-500 hover:text-white'}`}
                >
                  Key Features
                  {activeTab === "features" && (
                    <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-[2px] bg-red-600" />
                  )}
                </button>
              </div>

              {/* Tab Content */}
              <div className="min-h-[200px] mb-12">
                <AnimatePresence mode="wait">
                  {activeTab === "specs" ? (
                    <motion.div 
                      key="specs"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="grid grid-cols-2 gap-px border border-white/5 bg-white/5"
                    >
                      {Object.entries(bike.specs).map(([key, value]) => (
                        <div key={key} className="bg-[#050505] p-6 flex flex-col justify-center">
                          <div className="text-[9px] uppercase tracking-widest text-gray-500 mb-2">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </div>
                          <span className="text-xl md:text-2xl font-bold italic tracking-tighter text-[#F5F5F5]">{value}</span>
                        </div>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="features"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col gap-4"
                    >
                      {bike.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-4 p-4 border border-white/5 bg-[#0A0A0A]">
                          <div className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center shrink-0 mt-0.5">
                            <Check size={12} className="text-white" />
                          </div>
                          <span className="text-sm font-medium text-[#F5F5F5]/90 tracking-wide">{feature}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-6 mt-auto border-t border-white/5 pt-8">
                <button 
                  onClick={onTestRideClick}
                  className="flex-1 py-5 bg-red-600 hover:bg-red-700 text-white text-[10px] uppercase tracking-[0.2em] font-bold skew-x-[-15deg] transition-all group relative overflow-hidden"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer skew-x-[15deg]"></span>
                  <span className="skew-x-[15deg] block relative z-10">Schedule Test Ride</span>
                </button>
                <button className="flex-1 py-5 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[10px] uppercase tracking-[0.2em] font-bold skew-x-[-15deg] transition-all hover:border-red-600 group">
                  <span className="skew-x-[15deg] block group-hover:text-red-500 transition-colors">Configure Now</span>
                </button>
              </div>

            </motion.div>
          </div>
          
        </div>
      </div>
    </motion.div>
  );
}
