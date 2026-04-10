import { Cormorant_Garamond, Montserrat } from "next/font/google";

// --- LUXURY TYPOGRAPHY ---
// Cormorant Garamond: The "Manuscript" font for Headings
export const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
});

// Montserrat: The "Stone/Slate" font for UI and body text
export const sans = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "600", "800"],
  variable: "--font-sans",
});

// --- BRAND IDENTITY ---
export const BRAND_NAME = "Hayati Travels";
export const BRAND_SLOGAN = "Curated Legacies. Travel Experiences.";

// --- COLOR PALETTE (The "Earth & Arterial" Collection) ---
export const COLORS = {
  // Primary Action Color (The "Arterial Red" Seal)
  red: "#A33B3B",
  redHover: "#8B2E2E",

  // Backgrounds
  paper: "#F2EFE9", // Warm, high-end stationery feel
  stone: "#D1D1D1", // Structural grey for borders/dividers

  // Typography
  slate: "#2F3640", // Deep, soft charcoal for text (Better than pure black)
  stoneGradient: "linear-gradient(180deg, #1C1C1C 0%, #2D2D2D 100%)",
  // Overlays
  overlay: "rgba(47, 54, 64, 0.05)", // Ultra-subtle slate tint
};

// --- DESTINATION DATA (Sample for your Hero/Grid) ---
export const FEATURED_DESTINATIONS = [
  {
    id: "01",
    title: "The Al-Ula Monoliths",
    location: "Saudi Arabia",
    image: "/destinations/alula.jpg", // You can use your uploaded image here
    type: "Architectural",
    color: COLORS.red,
  },
  {
    id: "02",
    title: "Amalfi Private Estates",
    location: "Italy",
    image: "/destinations/italy.jpg",
    type: "Coastal",
    color: COLORS.slate,
  },
  {
    id: "03",
    title: "Kyoto Zen Gardens",
    location: "Japan",
    image: "/destinations/kyoto.jpg",
    type: "Spiritual",
    color: COLORS.stone,
  },
];

// --- NAVIGATION ---
export const NAV_LINKS = [
  { name: "The Collection", href: "/collection" },
  { name: "Private Jet", href: "/charter" },
  { name: "Our Philosophy", href: "/about" },
  { name: "Inquiry", href: "/contact" },
];

// --- MOTION SETTINGS (For that iOS-style smooth depth) ---
export const TRANSITION_SMOOTH = {
  duration: 1.2,
  ease: [0.16, 1, 0.3, 1] as any, // Custom cubic-bezier for "Luxury" feel
};

export const PARALLAX_STRENGTH = {
  text: -50, // Text moves slower
  subject: 30, // Image subject moves faster (creates depth)
};
