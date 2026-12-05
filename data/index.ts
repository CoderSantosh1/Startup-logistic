import raw from "./vector-transit.json";
import type { VectorTransitData } from "./types";

export type * from "./types";

// Typed assignment: if the JSON stops matching data/types.ts, the build fails here.
const data: VectorTransitData = raw;

const sec = data.VectorTransit.sections;

export const site = {
  brand: sec.Brand.variants.VectorBrand1,
  header: sec.Header.variants.VectorHeader1,
  hero: sec.Hero.variants.VectorHero1,
  stats: sec.Stats.variants.VectorStats1,
  about: sec.AboutSection.variants.VectorAbout1,
  services: sec.Services.variants.VectorServices1,
  banner: sec.Banner.variants.VectorBanner1,
  gallery: sec.Gallery.variants.VectorGallery1,
  whyChooseUs: sec.WhyChooseUs.variants.VectorWhyChooseUs1,
  quote: sec.QuoteForm.variants.VectorQuote1,
  footer: sec.Footer.variants.VectorFooter1,
};

export default data;
