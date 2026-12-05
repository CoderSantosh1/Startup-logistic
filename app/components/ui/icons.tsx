import {
  BadgeDollarSign,
  Clock,
  Globe,
  Headphones,
  MapPin,
  Package,
  Plane,
  Ship,
  ShieldCheck,
  TrainFront,
  Truck,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

// Icon names used in data/vector-transit.json -> components.
const icons: Record<string, LucideIcon> = {
  BadgeDollarSign,
  Clock,
  Globe,
  Headphones,
  MapPin,
  Package,
  Plane,
  Ship,
  ShieldCheck,
  TrainFront,
  Truck,
  Warehouse,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = icons[name] ?? Package;
  return <Cmp className={className} aria-hidden />;
}

// lucide-react has no brand icons, so social logos are drawn here.
const socialPaths: Record<string, string> = {
  facebook: "M14 8h3V4h-3a4 4 0 00-4 4v2H8v4h2v6h4v-6h3l1-4h-4V8z",
  instagram: "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 5a4 4 0 100 8 4 4 0 000-8zm5.5-1.5h.01",
  linkedin: "M4 9h4v11H4zM6 3a2 2 0 110 4 2 2 0 010-4zm4 6h4v1.6c.6-1 1.9-1.8 3.5-1.8 3 0 3.5 2 3.5 4.6V20h-4v-5.6c0-1.3 0-3-1.8-3s-2.2 1.4-2.2 2.9V20h-4z",
  x: "M4 4l16 16M20 4L4 20",
};

export function SocialIcon({ name }: { name: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={socialPaths[name] ?? socialPaths.x} />
    </svg>
  );
}
