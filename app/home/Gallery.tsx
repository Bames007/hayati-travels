"use client";

import { serif } from "@/app/utils/constant";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

const galleryItems = [
  {
    title: "Private Aviation",
    location: "Global Access",
    category: "Logistics",
    description:
      "Seamless transitions between continents aboard curated private jets.",
    img: "https://images.unsplash.com/photo-1757380971698-473d0aa4acef?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    size: "md:col-span-7 h-[600px]",
  },
  {
    title: "Remote Sanctuary",
    location: "Patagonia",
    category: "Retreat",
    description:
      "Exclusive access to hidden eco-lodges at the edge of the world.",
    img: "https://images.unsplash.com/photo-1760451747940-d16983033534?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEzfHx8ZW58MHx8fHx8",
    size: "md:col-span-5 h-[300px]",
  },
  {
    title: "The Altai Silence",
    location: "Mongolia",
    category: "Heritage",
    description: "Private nomadic expeditions across vast, untouched plains.",
    img: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dHJhdmVsJTIwdG91ciUyMGV4cGVyaWVuY2V8ZW58MHx8MHx8fDA%3D",
    size: "md:col-span-5 h-[275px] md:-mt-[275px]", // Pulls up on desktop for bento effect
  },
  {
    title: "Maritime Excellence",
    location: "Amalfi Coast",
    category: "Voyage",
    description: "Chartering the hidden coves of Positano at dawn.",
    img: "https://images.unsplash.com/flagged/photo-1577990233976-9f1e5eb458b3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHRyYXZlbCUyMHRvdXIlMjBleHBlcmllbmNlfGVufDB8fDB8fHww",
    size: "md:col-span-12 h-[500px]",
  },
];

export function HayatiGallery() {
  return (
    <section className="bg-[#F2EFE9] py-32 px-6 md:px-16 overflow-hidden selection:bg-[#C23B3B] selection:text-white">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-xl">
            <span className="text-[10px] font-black uppercase tracking-[0.6em] text-[#C23B3B] mb-4 block">
              The Portfolio
            </span>
            <h2
              className={`${serif.className} text-5xl md:text-7xl text-[#0F1115] leading-tight tracking-tighter`}
            >
              Curated <br />{" "}
              <span className="italic opacity-70">Experiences.</span>
            </h2>
          </div>
          <div className="max-w-sm border-l border-black/10 pl-8 pb-1">
            <p className="text-stone-500 text-sm md:text-base leading-relaxed">
              A refined anthology of journeys designed by Hayati. Every frame
              represents a commitment to unparalleled global access.
            </p>
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              initial="initial"
              whileInView="animate"
              whileHover="hover"
              whileTap="hover" // Triggers color and details on mobile tap
              viewport={{ once: false, amount: 0.3 }} // amount: 0.3 means trigger when 30% visible
              className={`${item.size} group relative overflow-hidden rounded-sm cursor-pointer shadow-sm`}
            >
              {/* Image Interaction */}
              <motion.img
                variants={{
                  initial: { scale: 1.1, filter: "grayscale(100%)" },
                  animate: { scale: 1.05, filter: "grayscale(100%)" },
                  hover: { scale: 1, filter: "grayscale(0%)" },
                }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover"
              />

              {/* Gradient Overlay - Darkens on interaction for text legibility */}
              <motion.div
                variants={{
                  initial: { opacity: 0.4 },
                  hover: { opacity: 0.85 },
                }}
                className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"
              />

              {/* Content Container */}
              <div className="absolute inset-0 p-6 md:p-12 flex flex-col justify-end pointer-events-none">
                {/* Category & Location - Visible on View/Hover */}
                <motion.div
                  variants={{
                    initial: { opacity: 0, y: 10 },
                    hover: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.4 }}
                  className="flex items-center gap-3 mb-4"
                >
                  <span className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.3em] bg-[#C23B3B] text-white px-3 py-1.5 rounded-[2px]">
                    {item.category}
                  </span>
                  <div className="flex items-center text-white/80 gap-1.5 text-[10px] uppercase tracking-widest">
                    <MapPin size={11} className="text-[#C23B3B]" />
                    {item.location}
                  </div>
                </motion.div>

                <div className="flex justify-between items-end gap-6">
                  <div className="flex-1">
                    <h3
                      className={`${serif.className} text-2xl md:text-4xl text-white tracking-tight leading-none`}
                    >
                      {item.title}
                    </h3>

                    {/* Description - Expands on Mobile Tap / Desktop Hover */}
                    <motion.div
                      variants={{
                        initial: { height: 0, opacity: 0, marginTop: 0 },
                        hover: { height: "auto", opacity: 1, marginTop: 12 },
                      }}
                      className="overflow-hidden"
                    >
                      <p className="text-white/60 text-xs md:text-sm leading-relaxed max-w-md">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Icon Button */}
                  <motion.div
                    variants={{
                      initial: { scale: 0.8, opacity: 0.5 },
                      hover: { scale: 1, opacity: 1, rotate: 45 },
                    }}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center text-white backdrop-blur-md bg-white/5"
                  >
                    <ArrowUpRight size={18} />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global CTA */}
        <div className="mt-20 flex justify-center">
          <button className="group flex items-center gap-6 py-5 px-10 border border-black/10 hover:border-[#C23B3B] transition-all rounded-full relative active:scale-95">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] relative z-10 transition-colors group-hover:text-[#C23B3B]">
              Inquire About Past Expeditions
            </span>
            <div className="w-2 h-2 rounded-full bg-[#C23B3B] animate-pulse" />
          </button>
        </div>
      </div>
    </section>
  );
}
