import { cargoTypes } from "./site";

export type QuoteInput = {
  name: string;
  email: string;
  phone: string;
  origin: string;
  destination: string;
  cargoType: string;
  weight: string;
  message: string;
};

export type QuoteErrors = Partial<Record<keyof QuoteInput, string>>;

export const emptyQuote: QuoteInput = {
  name: "",
  email: "",
  phone: "",
  origin: "",
  destination: "",
  cargoType: "",
  weight: "",
  message: "",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9\s()-]{7,20}$/;

export function isEmail(v: string) {
  return EMAIL.test(v.trim());
}

export function validateQuote(input: QuoteInput): QuoteErrors {
  const e: QuoteErrors = {};
  const name = input.name.trim();
  if (name.length < 2) e.name = "Please enter your full name.";
  else if (name.length > 80) e.name = "Name is too long.";

  if (!input.email.trim()) e.email = "Email is required.";
  else if (!isEmail(input.email)) e.email = "Enter a valid email address.";

  if (!input.phone.trim()) e.phone = "Phone is required.";
  else if (!PHONE.test(input.phone.trim()) || input.phone.replace(/\D/g, "").length < 7)
    e.phone = "Enter a valid phone number.";

  if (input.origin.trim().length < 2) e.origin = "Enter a pickup city.";
  if (input.destination.trim().length < 2) e.destination = "Enter a delivery city.";
  else if (input.destination.trim().toLowerCase() === input.origin.trim().toLowerCase())
    e.destination = "Delivery must differ from pickup.";

  if (!(cargoTypes as readonly string[]).includes(input.cargoType)) e.cargoType = "Choose a cargo type.";

  const w = Number(input.weight);
  if (!input.weight.trim()) e.weight = "Weight is required.";
  else if (!Number.isFinite(w) || w <= 0) e.weight = "Enter a weight above 0.";
  else if (w > 100000) e.weight = "For loads over 100,000 kg, call us.";

  if (input.message.length > 500) e.message = "Keep it under 500 characters.";
  return e;
}

/** Builds a valid tel: link (only "+" and digits), e.g. "+1 (000) 000-0000" -> "tel:+10000000000". */
export function telHref(phone: string) {
  const digits = phone.replace(/[^\d+]/g, "").replace(/(?!^)\+/g, "");
  if (!/^\+?\d{7,15}$/.test(digits)) throw new Error(`Invalid phone number: "${phone}"`);
  return `tel:${digits}`;
}

/** Builds a mailto: link, rejecting malformed addresses. */
export function mailHref(email: string) {
  if (!isEmail(email)) throw new Error(`Invalid email address: "${email}"`);
  return `mailto:${email.trim()}`;
}

export function mapHref(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}
