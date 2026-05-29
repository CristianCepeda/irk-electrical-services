export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  icon: string;
  imageUrl: string;
  offerings: string[];
  priceNote: string;
}


export const services: Service[] = [
  {
    slug: "ev-charger-installation",
    title: "EV Charger Installation",
    shortDescription: "Professional electric vehicle charging station installation for Orlando area homeowners.",
    longDescription:
      "In the evolving landscape of transportation, electric vehicles (EVs) represent the pinnacle of eco-friendly and efficient driving. As more homeowners make the switch to electric, the need for reliable, home-based charging solutions has never been greater. IRK Electrical Services, a name synonymous with excellence in the electrical industry of Orlando area, FL, is at the forefront of this green revolution, offering professional electric vehicle charging station installations that blend seamlessly with your lifestyle and electrical needs.",
    icon: "Car",
    imageUrl: "/image1.jpg",
    offerings: [
      "Level 2 (240V) home EV charger installation",
      "Tesla Wall Connector & universal J1772 chargers",
      "Dedicated 50A or 60A circuit installation",
      "Smart charger Wi-Fi setup & app configuration",
      "Commercial multi-unit EV charging stations",
      "HOA & apartment complex installations",
    ],
    priceNote: "Home EV charger installation starts at $399 (charger not included). Price varies based on panel location, distance, and permit requirements.",
  },
  {
    slug: "backup-generators",
    title: "Backup Generators",
    shortDescription: "Whole-home and standby generator installation to keep your power on.",
    longDescription:
      "In the face of unpredictable weather and occasional power outages, ensuring your home remains a sanctuary of comfort and safety is paramount. IRK Electrical Services, rooted in the Orlando area, FL, brings light to your home during the darkest storms with professional backup generator installations. As a licensed and insured company, we're dedicated to providing solutions that not only meet your immediate needs but also secure your peace of mind for the future. With over a decade of experience, our team understands the importance of reliable power — making us your trusted partner in safeguarding your home against interruptions. We install and connect standby generators from leading brands like Generac, Kohler, and Briggs & Stratton, handling the full electrical hookup including transfer switch, load calculation, permit, and inspection.",
    icon: "Zap",
    imageUrl: "/image2.jpg",
    offerings: [
      "Whole-home standby generator installation",
      "Automatic transfer switch (ATS) installation",
      "Manual transfer switch & interlock kits",
      "Generator load calculation & sizing",
      "Generac, Kohler & Briggs & Stratton authorized installs",
      "Permit application & utility coordination",
    ],
    priceNote: "Generator installation starts at $800 (generator not included). Full whole-home systems with ATS typically range $1,500–$3,500 installed. Free estimates provided.",
  },
  {
    slug: "panel-upgrades",
    title: "Electrical Panel Upgrade",
    shortDescription: "Safely upgrade your electrical panel to meet modern power demands.",
    longDescription:
      "In the heart of Florida, IRK Electrical Services stands as a beacon of excellence and reliability in the electrical industry. As a licensed and insured company, we're not just about addressing your immediate electrical needs; we're here to ensure your home's electrical system is robust, efficient, and ready to meet the demands of modern living. Among our specialized services, electrical panel upgrades exemplify our commitment to quality, safety, and customer satisfaction. Our licensed electricians assess your current system, recommend the right panel size, and handle the full upgrade — including permitting, inspection coordination, and utility company liaison. We install top-brand panels with full code compliance.",
    icon: "CircuitBoard",
    imageUrl: "/image3.jpg",
    offerings: [
      "100A to 200A or 400A panel upgrades",
      "Federal Pacific & Zinsco panel replacements",
      "Sub-panel installation",
      "Circuit breaker replacement & GFCI upgrades",
      "Permit application & inspection coordination",
      "Utility company coordination",
    ],
    priceNote: "Panel upgrades typically start at $1,200. Final pricing depends on panel size, home age, and local permit fees. Free in-home estimates always provided.",
  },
  {
    slug: "surge-protection",
    title: "Full House Surge Protector",
    shortDescription: "Whole-home surge protection to guard every outlet and appliance.",
    longDescription:
      "In today's technology-driven world, our homes are filled with valuable electronics and sophisticated appliances that enhance our daily lives. However, these critical devices are vulnerable to the whims of unpredictable power surges, which can occur from lightning strikes, utility disturbances, or internal home fluctuations. Protecting your home against these unpredictable events is not just a matter of safeguarding your gadgets, but preserving your peace of mind. This is where IRK Electrical Services steps in, offering top-tier full house surge protector installations to keep your home and belongings secure.",
    icon: "ShieldCheck",
    imageUrl: "/image4.jpg",
    offerings: [
      "Whole-home surge protection device (SPD) installation",
      "Panel-mounted Type 1 & Type 2 SPDs",
      "Point-of-use surge protector recommendations",
      "Lightning & utility surge protection",
      "Protection for HVAC, appliances & electronics",
      "Compatible with all panel brands",
    ],
    priceNote: "Whole-home surge protector installation starts at $250 (device included). Takes less than an hour in most homes.",
  },
];
