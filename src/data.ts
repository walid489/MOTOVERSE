import { Motorcycle } from "./types";

export const SHOWCASE_MOTOS: Motorcycle[] = [
  {
    id: "m-apex-r1",
    name: "Apex R1",
    tagline: "Track-Focused Precision",
    description: "Born on the track, refined for the street. The Apex R1 blends aerodynamic dominance with blistering 4-cylinder performance.",
    price: "$24,900",
    category: "sport",
    specs: {
      power: "215 HP",
      weight: "189 kg",
      acceleration: "0-100 km/h in 2.8s",
      topSpeed: "305 km/h",
      engine: "998cc Inline-Four",
      fuelCapacity: "17 Liters"
    },
    features: [
      "Carbon Fiber Fairings",
      "Semi-Active Electronic Suspension",
      "Cornering ABS & Traction Control",
      "Titanium Exhaust System"
    ],
    imageUrl: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3",
    gallery: [
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1558980394-0a06c4631733?auto=format&fit=crop&q=80&w=1200"
    ],
    emiStartsAt: "$399/mo",
    themeColor: "from-red-600 to-red-950"
  },
  {
    id: "m-phantom-viii",
    name: "Phantom VIII",
    tagline: "The Modern Power Cruiser",
    description: "An unapologetic silhouette meets excessive torque. The Phantom VIII renders long stretches of highway effortless in absolute luxury.",
    price: "$28,500",
    category: "cruiser",
    specs: {
      power: "162 HP",
      weight: "295 kg",
      acceleration: "0-100 km/h in 3.4s",
      topSpeed: "240 km/h",
      engine: "2500cc Twin-Cylinder",
      fuelCapacity: "24 Liters"
    },
    features: [
      "2500cc Twin-Cylinder Engine",
      "Custom Sculpted Leather Seat",
      "Forged Aluminum Wheels",
      "Premium Harman Kardon Audio"
    ],
    imageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3",
    gallery: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1558981420-c532902e58b4?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&q=80&w=1200"
    ],
    emiStartsAt: "$459/mo",
    themeColor: "from-amber-600 to-stone-900"
  },
  {
    id: "m-volt-s",
    name: "Volt S",
    tagline: "Silent Superiority",
    description: "The dawn of a new electric era. The Volt S strips away the noise, leaving pure, instant torque and a masterfully crafted minimalist aesthetic.",
    price: "$32,000",
    category: "electric",
    specs: {
      power: "150 HP equivalent",
      weight: "220 kg",
      acceleration: "0-100 km/h in 2.5s",
      topSpeed: "225 km/h",
      engine: "High-Output AC Motor",
      fuelCapacity: "150 kWh Battery"
    },
    features: [
      "Instant Torque Delivery",
      "350 km Urban Range",
      "Fast Charging: 0-80% in 30 mins",
      "Augmented Reality Dash"
    ],
    imageUrl: "https://images.unsplash.com/photo-1615172282427-9a57ef2d142e?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3",
    gallery: [
      "https://images.unsplash.com/photo-1615172282427-9a57ef2d142e?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1558981000-f294a6ed32b2?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1558981408-db0ecd8a1ee4?auto=format&fit=crop&q=80&w=1200"
    ],
    emiStartsAt: "$510/mo",
    themeColor: "from-blue-600 to-slate-900"
  }
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Bikes", href: "#bikes" },
  { label: "Brands", href: "#brands" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" }
];
