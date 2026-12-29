import type { SiteConfig } from './facts/facts';

export type { SiteConfig };

export const siteConfig: SiteConfig = {
  factsVersion: 1,
  language: "en",
  name: "Harlow Family Plumbing",
  tagline: "Flat-rate plumbing for Raleigh homes since 2004.",
  description: "Family-run residential plumber in Raleigh, NC. Repairs, water heaters, drain cleaning, repiping and 24/7 emergency service, with a flat-rate price quoted before any work starts.",
  url: "https://example.com",
  businessType: "plumbing",
  look: "bold",
  lookPalette: false,
  logo: { src: "", alt: "" },
  contact: {
    phone: "(919) 555-0142",
    email: "hello@example.com",
    address: {
      street: "",
      city: "Raleigh",
      state: "NC",
      zip: "27609",
      country: "US",
    },
  },
  social: {
  },
  hours: [
    { id: "weekdays", days: ["mo", "tu", "we", "th", "fr"], opens: "07:00", closes: "18:00", closed: false, label: "" },
    { id: "saturday", days: ["sa"], opens: "08:00", closes: "14:00", closed: false, label: "" },
    { id: "sunday", days: ["su"], opens: "", closes: "", closed: true, label: "" },
  ],
  serviceArea: {
    places: [
      { id: "raleigh", name: "Raleigh", kind: "city" },
      { id: "cary", name: "Cary", kind: "city" },
      { id: "garner", name: "Garner", kind: "city" },
      { id: "knightdale", name: "Knightdale", kind: "city" },
      { id: "wake-forest", name: "Wake Forest", kind: "city" },
      { id: "wake-county", name: "Wake County", kind: "county" },
    ],
  },
  services: [
    { id: "everyday-repairs", name: "Everyday repairs", description: "Leaky faucets, running toilets, under-sink leaks, noisy pipes and low water pressure, usually fixed on the first visit." },
    { id: "water-heaters", name: "Water heaters", description: "Repair and replacement of gas and electric tank water heaters and tankless units, with the old unit hauled away." },
    { id: "drain-cleaning", name: "Drain cleaning", description: "Kitchen, bath, laundry and main line clogs cleared, with a camera inspection when a drain keeps coming back." },
    { id: "whole-house-repiping", name: "Whole-house repiping", description: "Old galvanized or polybutylene pipe replaced in two to three days, with drywall openings patched afterwards." },
    { id: "fixture-installation", name: "Fixture installation", description: "Faucets, toilets, sinks, garbage disposals, shower valves and outdoor spigots installed cleanly." },
    { id: "24-7-emergency", name: "24/7 emergency service", description: "Burst pipes, overflows and leaking water heaters handled any hour, with the phone answered by our own team." },
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerLinks: [{ id: "links", heading: "Quick links", links: [{ label: "Privacy policy", href: "/privacy" }] }],
  footer: { contactHeading: "Contact", hoursHeading: "Hours", legal: "" },
};

export const { navigation } = siteConfig;
export default siteConfig;
