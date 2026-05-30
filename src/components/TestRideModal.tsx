import { useState, FormEvent, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Check, CalendarDays, Clock, User, Phone, Mail } from "lucide-react";
import { SHOWCASE_MOTOS } from "../data";

interface TestRideModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedBikeId?: string;
}

export default function TestRideModal({ isOpen, onClose, preselectedBikeId }: TestRideModalProps) {
  const [step, setStep] = useState<"form" | "success">("form");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    bikeId: "",
    date: "",
    time: "",
  });

  useEffect(() => {
    if (isOpen) {
      setStep("form");
      setFormData(prev => ({ ...prev, bikeId: preselectedBikeId || "" }));
    }
  }, [isOpen, preselectedBikeId]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setStep("success");
    }, 500);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => setStep("form"), 300); // Reset after animation
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-xl bg-[#0A0A0A] border border-white/10 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/5 bg-gradient-to-r from-[#050505] to-[#111]">
              <h2 className="text-2xl font-black italic tracking-tighter uppercase text-[#F5F5F5]">
                {step === "form" ? "Book Test Ride" : "Booking Confirmed"}
              </h2>
              <button 
                onClick={handleClose}
                aria-label="Close modal"
                className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8">
              <AnimatePresence mode="wait">
                {step === "form" ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {/* Name */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Full Name</label>
                        <div className="relative">
                          <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                          <input 
                            required
                            type="text" 
                            value={formData.name}
                            onChange={e => setFormData({...formData, name: e.target.value})}
                            className="w-full bg-[#111] border border-white/10 py-3 pl-10 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-600/50 transition-colors"
                            placeholder="John Doe"
                          />
                        </div>
                      </div>

                      {/* Phone */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Phone Number</label>
                        <div className="relative">
                          <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                          <input 
                            required
                            type="tel" 
                            value={formData.phone}
                            onChange={e => setFormData({...formData, phone: e.target.value})}
                            className="w-full bg-[#111] border border-white/10 py-3 pl-10 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-600/50 transition-colors"
                            placeholder="+1 234 567 890"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Email Address</label>
                      <div className="relative">
                        <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input 
                          required
                          type="email" 
                          value={formData.email}
                          onChange={e => setFormData({...formData, email: e.target.value})}
                          className="w-full bg-[#111] border border-white/10 py-3 pl-10 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-600/50 transition-colors"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    {/* Model Selection */}
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Select Model</label>
                      <select 
                        required
                        value={formData.bikeId}
                        onChange={e => setFormData({...formData, bikeId: e.target.value})}
                        className="w-full bg-[#111] border border-white/10 py-3 px-4 text-sm text-white focus:outline-none focus:border-red-600/50 transition-colors appearance-none"
                      >
                        <option value="" disabled>Choose a machine...</option>
                        {SHOWCASE_MOTOS.map(moto => (
                          <option key={moto.id} value={moto.id}>{moto.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {/* Date */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Preferred Date</label>
                        <div className="relative">
                          <CalendarDays size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                          <input 
                            required
                            type="date" 
                            value={formData.date}
                            onChange={e => setFormData({...formData, date: e.target.value})}
                            className="w-full bg-[#111] border border-white/10 py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-red-600/50 transition-colors [color-scheme:dark]"
                          />
                        </div>
                      </div>

                      {/* Time */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Preferred Time</label>
                        <div className="relative">
                          <Clock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                          <input 
                            required
                            type="time" 
                            value={formData.time}
                            onChange={e => setFormData({...formData, time: e.target.value})}
                            className="w-full bg-[#111] border border-white/10 py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-red-600/50 transition-colors [color-scheme:dark]"
                          />
                        </div>
                      </div>
                    </div>

                    <button 
                      type="submit"
                      className="w-full mt-4 py-4 bg-red-600 hover:bg-red-700 text-white text-[10px] uppercase tracking-[0.2em] font-bold skew-x-[-15deg] transition-all group relative overflow-hidden"
                    >
                      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer skew-x-[15deg]"></span>
                      <span className="skew-x-[15deg] block relative z-10">Confirm Booking</span>
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
                      className="w-20 h-20 bg-red-600/20 rounded-full flex items-center justify-center mb-6"
                    >
                      <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                        <Check size={32} className="text-white" />
                      </div>
                    </motion.div>
                    
                    <h3 className="text-3xl font-black italic tracking-tighter uppercase text-[#F5F5F5] mb-2">Request Received</h3>
                    <p className="text-gray-400 text-sm max-w-sm mb-8 leading-relaxed">
                      Your test ride request for the <strong>{SHOWCASE_MOTOS.find(m => m.id === formData.bikeId)?.name}</strong> has been logged. Our concierge will contact you shortly to confirm the appointment.
                    </p>
                    
                    <button 
                      onClick={handleClose}
                      className="px-10 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[10px] uppercase tracking-[0.2em] font-bold skew-x-[-15deg] transition-all hover:border-red-600"
                    >
                      <span className="skew-x-[15deg] block">Return to Showroom</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
