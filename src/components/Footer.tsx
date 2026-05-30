import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#050505] pt-20 pb-10 px-6 lg:px-12">
      <div className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center mb-6">
              <span className="text-2xl font-black tracking-tighter italic text-[#F5F5F5]">MOTOVERSE</span>
              <span className="text-red-600 font-normal ml-0.5 text-3xl leading-none">.</span>
            </div>
            <p className="text-sm text-gray-400 max-w-md leading-relaxed mb-8">
              Pushing the boundaries of velocity and design. MotoVerse is the premier destination for next-generation performance machines.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 transition-colors">
                <span className="sr-only">Instagram</span>
                IG
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 transition-colors">
                <span className="sr-only">Twitter</span>
                X
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 transition-colors">
                <span className="sr-only">YouTube</span>
                YT
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[9px] uppercase tracking-widest text-gray-500 mb-6">Models</h3>
            <ul className="flex flex-col gap-4 text-xs tracking-widest uppercase">
              <li><a href="#" className="text-gray-300 hover:text-red-500 transition-colors flex items-center gap-2 group">Apex R1 <ArrowUpRight size={12} className="opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" /></a></li>
              <li><a href="#" className="text-gray-300 hover:text-red-500 transition-colors flex items-center gap-2 group">Phantom VIII <ArrowUpRight size={12} className="opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" /></a></li>
              <li><a href="#" className="text-gray-300 hover:text-red-500 transition-colors flex items-center gap-2 group">Volt S <ArrowUpRight size={12} className="opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" /></a></li>
              <li><a href="#" className="text-gray-300 hover:text-red-500 transition-colors flex items-center gap-2 group">Legacy Collection <ArrowUpRight size={12} className="opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all" /></a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[9px] uppercase tracking-widest text-gray-500 mb-6">Company</h3>
            <ul className="flex flex-col gap-4 text-xs tracking-widest uppercase">
              <li><a href="#" className="text-gray-300 hover:text-[#F5F5F5] transition-colors">About</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#F5F5F5] transition-colors">Engineering</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#F5F5F5] transition-colors">Dealerships</a></li>
              <li><a href="#" className="text-gray-300 hover:text-[#F5F5F5] transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5">
          <p className="text-[9px] uppercase tracking-widest text-gray-600 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} MotoVerse Technologies.
          </p>
          <div className="flex gap-6 text-[9px] uppercase tracking-widest text-gray-600">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Legal</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
