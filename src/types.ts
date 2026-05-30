export interface Motorcycle {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: string;
  category: "sport" | "cruiser" | "electric" | "adventure";
  specs: {
    power: string;
    weight: string;
    acceleration: string;
    topSpeed: string;
    engine?: string;
    fuelCapacity?: string;
  };
  features: string[];
  imageUrl: string;
  gallery?: string[];
  emiStartsAt?: string;
  themeColor: string;
}

export interface NavItem {
  label: string;
  href: string;
}
