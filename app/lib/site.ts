export const navLinks = [
  { id: "home", label: "Home" },
   { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "gallery", label: "Gallery" },
  { id: "why-choose-us", label: "Why Choose Us" },
] as const;

export const services = [
  { title: "Road Freight", text: "FTL & LTL across every route.", image: "/image/service-road.svg" },
  { title: "Ocean Freight", text: "Port-to-port container shipping.", image: "/image/service-ocean.svg" },
  { title: "Air Cargo", text: "Time-critical, worldwide.", image: "/image/service-air.svg" },
  { title: "Warehousing", text: "Secure storage & fulfilment.", image: "/image/service-warehouse.svg" },
  { title: "Rail Freight", text: "Bulk loads, lower emissions.", image: "/image/service-rail.svg" },
  { title: "Last-Mile Delivery", text: "Right to the doorstep.", image: "/image/service-lastmile.svg" },
] as const;

export const galleryCategories = ["All", "Road", "Ocean", "Air", "Warehouse"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export const galleryItems: { src: string; alt: string; category: Exclude<GalleryCategory, "All"> }[] = [
  { src: "/image/gallery-1.svg", alt: "Truck on a coastal road at night", category: "Road" },
  { src: "/image/gallery-2.svg", alt: "Container ship at the port by day", category: "Ocean" },
  { src: "/image/gallery-3.svg", alt: "Cargo plane at sunset", category: "Air" },
  { src: "/image/gallery-4.svg", alt: "Distribution hub at dawn", category: "Warehouse" },
  { src: "/image/gallery-5.svg", alt: "Freight train through the mountains", category: "Road" },
  { src: "/image/gallery-6.svg", alt: "Delivery vans in the city at night", category: "Road" },
  { src: "/image/gallery-7.svg", alt: "Container yard with crane", category: "Ocean" },
  { src: "/image/gallery-8.svg", alt: "Trucks on the highway at sunset", category: "Road" },
  { src: "/image/gallery-9.svg", alt: "Air freight terminal at dusk", category: "Air" },
];

export const cargoTypes = ["General cargo", "Refrigerated", "Hazardous", "Oversized", "Documents / parcels"] as const;

// Contact details shown in the footer. Change them here only.
export const contact = {
  address: "500 Terry, USA",
  email: "info@xyz.com",
  phone: "+1 000 000 0000",
} as const;
