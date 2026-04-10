"use client";

import { motion } from "framer-motion";
import { Plus, ArrowUpRight } from "lucide-react";
import { serif, sans } from "@/app/utils/constant";

const FEATURES = [
  {
    title: "The Hayati Philosophy",
    subtitle: "Soul Motion",
    description:
      "We do not merely transport; we choreograph transformations. For the discerning collector of moments, we unite the profound silence of Java peaks with the high-octane pulse of the Dubai skyline.",
    size: "col-span-12 lg:col-span-8",
    bg: "bg-[#0D0D0D]",
    textColor: "text-[#F2EFE9]",
    accent: "text-[#A33B3B]",
    icon: <PhilosophySVG />,
  },
  {
    title: "Curated Privacy",
    subtitle: "Absolute Discretion",
    description:
      "Private entries. Monument access before dawn. Discretion is our foundational tenet and our greatest luxury.",
    size: "col-span-12 lg:col-span-4",
    bg: "bg-[#A33B3B]",
    textColor: "text-[#F2EFE9]",
    accent: "text-[#F2EFE9]",
    icon: <PrivacySVG />,
  },
  {
    title: "The Itinerary",
    subtitle: "Three Sovereigns",
    description:
      "JAVA • DUBAI • NORWAY. A trilogy of landscapes defined by their rarity and raw beauty.",
    size: "col-span-12 md:col-span-6 lg:col-span-4",
    bg: "bg-white/50 backdrop-blur-sm border border-black/5",
    textColor: "text-[#0D0D0D]",
    accent: "text-[#A33B3B]",
    icon: <ItinerarySVG />,
  },
  {
    title: "Culinary Heritage",
    subtitle: "Ancestral Maps",
    description:
      "From cliff-side lobsters in Java to Michelin-starred dining in the clouds. Every meal is a map of history.",
    size: "col-span-12 md:col-span-6 lg:col-span-8",
    bg: "bg-[#0D0D0D]",
    textColor: "text-[#F2EFE9]",
    accent: "text-[#A33B3B]",
    icon: <CulinarySVG />,
  },
];

export default function HayatiAbout() {
  return (
    <section className="bg-[#D6D3D1] py-20 md:py-32 lg:py-40 px-6 lg:px-24 relative overflow-hidden">
      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]" />

      {/* Header - Scaled for Mobile */}
      <div className="mb-16 md:mb-24 space-y-4 relative z-10 max-w-5xl">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className={`${sans.className} text-[9px] md:text-[10px] uppercase tracking-[0.6em] md:tracking-[0.8em] text-[#A33B3B] font-light block`}
        >
          Collective Insights
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className={`${serif.className} text-4xl md:text-6xl lg:text-7xl text-[#0D0D0D] leading-[1.1] md:leading-[0.9] font-bold uppercase tracking-tighter`}
        >
          Hayati: Beyond the <br className="hidden md:block" />
          <span className="italic font-light opacity-40">
            Standard Expedition.
          </span>
        </motion.h2>
      </div>

      {/* Bento Grid - Responsive Gap & Columns */}
      <div className="grid grid-cols-12 gap-4 md:gap-6 relative z-10">
        {FEATURES.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            whileHover={{
              scale: 0.99,
              transition: { duration: 0.4, ease: "circOut" },
            }}
            whileTap={{ scale: 0.97 }}
            className={`${item.size} ${item.bg} p-8 md:p-10 lg:p-14 flex flex-col justify-between group cursor-pointer relative transition-colors duration-500`}
          >
            {/* Hover Accent Glow */}
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-12">
                <motion.div
                  className={`${item.accent} transition-transform duration-700 group-hover:rotate-[360deg]`}
                >
                  {item.icon}
                </motion.div>
                <div
                  className={`${item.textColor} opacity-20 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-500`}
                >
                  <Plus size={16} strokeWidth={1} />
                </div>
              </div>

              <span
                className={`${sans.className} text-[8px] md:text-[9px] font-bold uppercase tracking-[0.4em] ${item.accent} mb-4 block`}
              >
                {item.subtitle}
              </span>

              <h3
                className={`${serif.className} text-2xl md:text-3xl lg:text-4xl mb-8 ${item.textColor} leading-tight`}
              >
                {item.title}
              </h3>
            </div>

            <div className="relative z-10 flex flex-col gap-6">
              <div className="h-[1px] w-full bg-current opacity-10 group-hover:w-full transition-all duration-700" />
              <div className="flex items-end justify-between">
                <p
                  className={`${sans.className} text-[11px] md:text-[12px] leading-relaxed tracking-wide ${item.textColor} opacity-60 max-w-[80%] font-light`}
                >
                  {item.description}
                </p>
                <div
                  className={`${item.textColor} opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0`}
                >
                  <ArrowUpRight size={18} strokeWidth={1.5} />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// Technical Line-Art SVGs
function PhilosophySVG() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      className="stroke-current"
    >
      <circle cx="12" cy="12" r="10" strokeWidth="0.5" strokeDasharray="2 2" />
      <path d="M12 2L12 22M2 12L22 12" strokeWidth="0.5" />
      <path d="M7 7L17 17M17 7L7 17" strokeWidth="0.5" />
      <circle cx="12" cy="12" r="3" strokeWidth="1" />
    </svg>
  );
}

function PrivacySVG() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      className="stroke-current"
    >
      <rect x="5" y="11" width="14" height="10" rx="2" strokeWidth="1" />
      <path
        d="M8 11V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V11"
        strokeWidth="1"
      />
      <circle cx="12" cy="16" r="1" fill="currentColor" />
    </svg>
  );
}

function ItinerarySVG() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      className="stroke-current"
    >
      <path
        d="M4 6H20M4 12H20M4 18H14"
        strokeWidth="1"
        strokeLinecap="square"
      />
      <circle cx="18" cy="18" r="2" strokeWidth="1" />
    </svg>
  );
}

function CulinarySVG() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      className="stroke-current"
    >
      <path d="M12 3L12 21M3 12L21 12" strokeWidth="0.5" opacity="0.3" />
      <path
        d="M12 8C14.2091 8 16 9.79086 16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8Z"
        strokeWidth="1"
      />
      <path d="M12 2L12 4M12 20L12 22M2 12L4 12M20 12L22 12" strokeWidth="1" />
    </svg>
  );
}
