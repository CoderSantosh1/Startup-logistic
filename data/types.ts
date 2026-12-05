// Shapes of every section in vector-transit.json.
// data/index.ts assigns the JSON to VectorTransitData, so a missing or misspelled key fails `tsc`.

export interface ImageRef {
  src: string;
  alt: string;
}

export interface SizedImage extends ImageRef {
  width: number;
  height: number;
}

export interface LinkRef {
  label: string;
  href: string;
}

export interface SectionProps<T> {
  data?: T;
  className?: string;
}

export interface BrandData {
  name: string;
  tagline: string;
  logo: SizedImage;
  logoMark: string;
  siteTitle: string;
  siteDescription: string;
  themeColor: string;
}

export interface NavItem extends LinkRef {
  id: string;
}

export interface HeaderData {
  logo: SizedImage;
  navItems: NavItem[];
  cta: LinkRef;
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  line1: string;
  line2: string;
}

export interface HeroData {
  intervalMs: number;
  slides: HeroSlide[];
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface StatsData {
  stats: StatItem[];
}

export interface AboutData {
  badge: string;
  title: string;
  description: string;
  image: ImageRef;
  experience: { value: string; label: string };
  points: { id: string; label: string }[];
  images: (ImageRef & { id: string })[];
}

export interface ServiceItem {
  id: string;
  title: string;
  text: string;
  image: string;
  icon: string;
}

export interface ServicesData {
  badge: string;
  title: string;
  cta: LinkRef;
  services: ServiceItem[];
}

export interface BannerData {
  bgImage: ImageRef;
  title: string;
  cta: LinkRef;
}

export interface GalleryItem extends ImageRef {
  id: string;
  category: string;
}

export interface GalleryData {
  badge: string;
  title: string;
  allLabel: string;
  categories: string[];
  items: GalleryItem[];
}

export interface Reason {
  id: string;
  title: string;
  icon: string;
}

export interface WhyChooseUsData {
  badge: string;
  title: string;
  bgImage: string;
  reasons: Reason[];
}

export interface QuoteField {
  name: string;
  label: string;
  type: string;
  placeholder: string;
  autoComplete: string;
}

export interface QuoteFormData {
  badge: string;
  title: string;
  description: string;
  bgImage: string;
  referencePrefix: string;
  submitLabel: string;
  fields: QuoteField[];
  cargo: { label: string; placeholder: string; options: string[] };
  message: { label: string; placeholder: string; maxLength: number };
  success: { title: string; text: string; buttonLabel: string };
}

export interface SocialLink extends LinkRef {
  id: string;
  icon: string;
}

export interface ContactInfo {
  address: string;
  email: string;
  phone: string;
}

export interface FooterData {
  logo: SizedImage;
  tagline: string;
  socials: SocialLink[];
  exploreTitle: string;
  servicesTitle: string;
  contactTitle: string;
  contact: ContactInfo;
  newsletter: { title: string; placeholder: string; buttonLabel: string; success: string };
  copyright: string;
  poweredBy: LinkRef;
  backToTop: LinkRef;
}

type Variants<K extends string, T> = { variants: Record<K, T> };

export interface VectorTransitData {
  VectorTransit: {
    templateComponents: string[];
    sections: {
      Brand: Variants<"VectorBrand1", BrandData>;
      Header: Variants<"VectorHeader1", HeaderData>;
      Hero: Variants<"VectorHero1", HeroData>;
      Stats: Variants<"VectorStats1", StatsData>;
      AboutSection: Variants<"VectorAbout1", AboutData>;
      Services: Variants<"VectorServices1", ServicesData>;
      Banner: Variants<"VectorBanner1", BannerData>;
      Gallery: Variants<"VectorGallery1", GalleryData>;
      WhyChooseUs: Variants<"VectorWhyChooseUs1", WhyChooseUsData>;
      QuoteForm: Variants<"VectorQuote1", QuoteFormData>;
      Footer: Variants<"VectorFooter1", FooterData>;
    };
  };
}
