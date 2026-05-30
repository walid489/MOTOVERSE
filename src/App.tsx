import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedBikes from './components/FeaturedBikes';
import Brands from './components/Brands';
import Services from './components/Services';
import About from './components/About';
import Showcase from './components/Showcase';
import Contact from './components/Contact';
import BikeDetails from './components/BikeDetails';
import AIAssistant from './components/AIAssistant';
import Footer from './components/Footer';
import TestRideModal from './components/TestRideModal';
import { Motorcycle } from './types';
import { AnimatePresence } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [selectedBike, setSelectedBike] = useState<Motorcycle | null>(null);
  const [isTestRideOpen, setIsTestRideOpen] = useState(false);
  const [testRideBikeId, setTestRideBikeId] = useState<string>("");

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.2,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);

    gsap.ticker.lagSmoothing(0);

    // Handle anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href')?.substring(1);
        if (targetId) {
          const targetElement = document.getElementById(targetId);
          if (targetElement) {
            lenis.scrollTo(targetElement);
          }
        }
      });
    });

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  const handleTestRideClick = (bikeId?: string) => {
    setTestRideBikeId(bikeId || "");
    setIsTestRideOpen(true);
  };

  return (
    <main className="min-h-screen selection:bg-red-600/30 selection:text-red-200 relative">
      <Header />
      <Hero />
      <FeaturedBikes onBikeClick={setSelectedBike} />
      <Brands />
      <Services />
      <About />
      <Showcase onBikeClick={setSelectedBike} />
      <Contact />
      <Footer />
      <AIAssistant />

      <AnimatePresence>
        {selectedBike && (
          <BikeDetails 
            bike={selectedBike} 
            onClose={() => setSelectedBike(null)} 
            onTestRideClick={() => handleTestRideClick(selectedBike.id)}
          />
        )}
      </AnimatePresence>

      <TestRideModal 
        isOpen={isTestRideOpen} 
        onClose={() => setIsTestRideOpen(false)} 
        preselectedBikeId={testRideBikeId} 
      />
    </main>
  );
}
