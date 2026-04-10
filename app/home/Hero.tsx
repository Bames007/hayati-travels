"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Calendar,
  Users,
  X,
  MapPin,
  Compass,
  Plane,
  Briefcase,
  ArrowRight,
  Info,
} from "lucide-react";
import { serif } from "@/app/utils/constant";

const TOURS = [
  {
    id: "01",
    name: "Java Peaks",
    location: "Indonesia",
    img: "https://images.unsplash.com/photo-1534008897995-27a23e859048?q=80&w=2000",
    video: "fJ4jfvS5v4o",
    description: "Volcanic horizons and ancient cultural heritage.",
    stats: { temp: "24°C", elevation: "3,676m", flight: "14h" },
  },
  {
    id: "02",
    name: "Kyoto Zen",
    location: "Japan",
    img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2000",
    video: "otucuDvv_tk",
    description: "Serene temple retreats and traditional tea ceremonies.",
    stats: { temp: "18°C", elevation: "45m", flight: "11h" },
  },
  {
    id: "03",
    name: "Azure Skyline",
    location: "Dubai",
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2000",
    video: "CE6bU0O0D0s",
    description: "Ultra-luxury architecture meets the Arabian desert.",
    stats: { temp: "32°C", elevation: "828m", flight: "7h" },
  },
  {
    id: "04",
    name: "Nordic Light",
    location: "Iceland",
    img: "https://images.unsplash.com/photo-1520635360276-79f3dbd809f6?q=80&w=2000",
    video: "JkGt4HgRkqY",
    description: "The Aurora Borealis over glacial landscapes.",
    stats: { temp: "-2°C", elevation: "1,211m", flight: "3h" },
  },
  {
    id: "05",
    name: "Fjord Horizon",
    location: "Norway",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2000",
    video: "Squ_xqlOX2g",
    description: "Deep blue fjords and legendary Viking heritage.",
    stats: { temp: "12°C", elevation: "1,500m", flight: "2h" },
  },
];

export default function HayatiEvolution() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(
      new Date().toLocaleDateString("en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    );
  }, []);

  const tour = TOURS[currentIndex];

  return (
    <div className="relative min-h-screen w-full bg-[#050505] text-[#FDFBF7] overflow-x-hidden flex flex-col font-sans selection:bg-[#C23B3B] selection:text-white">
      {/* --- LAYER 1000: MODALS (HIGHEST PRIORITY) --- */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-black/98 flex items-center justify-center p-4 md:p-12 backdrop-blur-2xl"
          >
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-6 right-6 md:top-10 md:right-10 text-white/50 hover:text-white transition-all z-[1010] bg-white/10 p-3 rounded-full"
            >
              <X size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full max-w-6xl aspect-video rounded-2xl md:rounded-[40px] overflow-hidden shadow-[0_0_100px_rgba(194,59,59,0.2)] ring-1 ring-white/20 bg-black"
            >
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&rel=0`}
                allowFullScreen
                className="border-none"
              />
            </motion.div>
          </motion.div>
        )}

        {isBookingOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBookingOpen(false)}
              className="fixed inset-0 z-[1000] bg-black/80 backdrop-blur-xl"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 z-[1010] w-full max-w-md bg-[#E8E4DF] text-[#1a1a1a] shadow-2xl flex flex-col stone-texture"
            >
              <div className="p-8 md:p-10 border-b border-black/5 flex justify-between items-center bg-white/30 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <h2
                    className={`${serif.className} text-3xl uppercase tracking-tighter`}
                  >
                    Travel Plan
                  </h2>
                </div>
                <button
                  onClick={() => setIsBookingOpen(false)}
                  className="p-3 bg-black/5 hover:bg-black/10 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-8 md:p-10 space-y-8 flex-1 overflow-y-auto">
                <div className="bg-black text-white p-6 rounded-3xl space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.3em] opacity-50">
                    Selected Travel
                  </p>
                  <p className="text-2xl font-bold tracking-tighter uppercase leading-none">
                    {tour.name}
                  </p>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 flex items-center gap-2">
                    <Briefcase size={12} /> Experience Tier
                  </label>
                  <select className="w-full bg-white border border-black/10 p-5 rounded-2xl font-bold appearance-none outline-none focus:ring-2 focus:ring-[#C23B3B] cursor-pointer">
                    <option>Standard Concierge</option>
                    <option>Vanguard (Private Guide)</option>
                    <option>Celestial (Ultra-Luxury)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 flex items-center gap-2">
                      <Calendar size={12} /> Window
                    </label>
                    <input
                      type="date"
                      className="w-full bg-white border border-black/10 p-4 rounded-xl font-bold"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 flex items-center gap-2">
                      <Users size={12} /> Party
                    </label>
                    <input
                      type="number"
                      defaultValue={1}
                      className="w-full bg-white border border-black/10 p-4 rounded-xl font-bold"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-black/5">
                  <button className="w-full py-6 bg-black text-white rounded-2xl font-black uppercase tracking-[0.5em] text-[10px] hover:bg-[#C23B3B] transition-all shadow-xl active:scale-95">
                    Confirm Reservation
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={tour.img}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0"
          >
            {/* BG Image with Depth */}
            <motion.img
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5 }}
              src={tour.img}
              className="h-full w-full object-cover brightness-[0.4] scale-105"
              alt="bg"
            />

            {/* Centered Typography Layer */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-4">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center"
              >
                <h1
                  className={`${serif.className} text-[22vw] md:text-[13vw] leading-[0.7] uppercase tracking-tighter opacity-70 mix-blend-plus-lighter`}
                >
                  {tour.name.split(" ")[0]}
                </h1>
                <p className="mt-6 text-[10px] md:text-[14px] uppercase tracking-[1em] text-[#C23B3B] font-black pl-[1em]">
                  {tour.location}
                </p>
              </motion.div>
            </div>

            {/* Depth Mask Layer */}
            <div
              className="absolute inset-0 z-20 h-full w-full object-cover brightness-[0.4] pointer-events-none"
              style={{
                backgroundImage: `url(${tour.img})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                WebkitMaskImage:
                  "linear-gradient(to top, black 25%, transparent 75%)",
                maskImage:
                  "linear-gradient(to top, black 25%, transparent 75%)",
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Hero Actions - Mobile Optimized */}
        <div className="absolute bottom-24 md:bottom-20 left-6 right-6 md:left-12 z-40 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12">
          <button
            onClick={() => setIsBookingOpen(true)}
            className="w-full md:w-auto bg-white text-black px-12 py-6 rounded-full text-[11px] font-black uppercase tracking-[0.3em] hover:bg-[#C23B3B] hover:text-white transition-all shadow-[0_20px_50px_rgba(0,0,0,0.5)] active:scale-95"
          >
            Initiate Plan
          </button>

          <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-start">
            <button
              onClick={() => setActiveVideo(tour.video)}
              className="flex items-center gap-4 group"
            >
              <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#C23B3B] group-hover:border-[#C23B3B] transition-all duration-500 group-hover:scale-110 shadow-xl bg-black/20 backdrop-blur-sm">
                <Play size={18} fill="currentColor" />
              </div>
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-60 group-hover:opacity-100 transition-opacity">
                View Film
              </span>
            </button>

            {/* Quick Details Pills (Mobile Awesome Addition) */}
            <div className="hidden lg:flex gap-4">
              {Object.entries(tour.stats).map(([key, val]) => (
                <div
                  key={key}
                  className="px-5 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
                >
                  <p className="text-[8px] uppercase tracking-widest text-white/30 mb-0.5">
                    {key}
                  </p>
                  <p className="text-[10px] font-bold">{val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- BENTO SECTION (MOBILE RESPONSIVE) --- */}
      <section className="px-4 md:px-12 py-10 relative z-40 -mt-16 md:-mt-24">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4 auto-rows-[160px] md:auto-rows-[180px]">
          {/* Detailed Preview Card */}
          <div className="col-span-2 row-span-2 bg-white/[0.03] backdrop-blur-3xl border border-white/10 rounded-[30px] md:rounded-[40px] p-6 md:p-10 flex flex-col justify-end group overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-30 transition-opacity">
              <Compass size={120} className="text-white" />
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              key={tour.id}
              className="relative z-10"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="h-[1px] w-8 bg-[#C23B3B]" />
                <span className="text-[10px] uppercase tracking-[0.4em] text-[#C23B3B] font-black">
                  Travel Details
                </span>
              </div>
              <h3
                className={`${serif.className} text-4xl md:text-5xl mb-4 tracking-tighter`}
              >
                {tour.name}
              </h3>
              <p className="text-[12px] md:text-[14px] text-white/60 leading-relaxed mb-8 max-w-sm">
                {tour.description} Experience the unbridled beauty of{" "}
                {tour.location} with our private guides.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest group/btn"
                >
                  Explore Plan{" "}
                  <ArrowRight
                    size={14}
                    className="group-hover/btn:translate-x-2 transition-transform"
                  />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Destination Gallery */}
          {TOURS.map((item, idx) => (
            <motion.div
              key={item.id}
              onClick={() => setCurrentIndex(idx)}
              whileHover={{ y: -8 }}
              className={`relative rounded-[30px] md:rounded-[40px] overflow-hidden cursor-pointer transition-all duration-700
                ${currentIndex === idx ? "ring-2 ring-[#C23B3B] ring-offset-4 ring-offset-black scale-[0.98]" : "opacity-40 hover:opacity-100 hover:scale-[1.02]"}`}
            >
              <img src={item.img} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute bottom-5 left-5 md:bottom-6 md:left-6">
                <p className="text-[8px] font-mono text-[#C23B3B] mb-1">
                  Experience 0{idx + 1}
                </p>
                <p className="text-[10px] md:text-[12px] font-black uppercase tracking-tighter">
                  {item.name}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- MOBILE FOOTER INFO --- */}
      <footer className="p-8 md:hidden text-center border-t border-white/5 bg-black">
        <p className="text-[9px] uppercase tracking-[0.3em] opacity-30">
          © 2026 Hayati Private Expeditions
        </p>
      </footer>

      <style jsx global>{`
        .stone-texture {
          background-image: url("https://www.transparenttextures.com/patterns/natural-paper.png");
          background-blend-mode: multiply;
        }
        /* Custom Smooth Scroll for the whole page */
        html {
          scroll-behavior: smooth;
        }

        /* Premium Scrollbar */
        ::-webkit-scrollbar {
          width: 4px;
        }
        ::-webkit-scrollbar-track {
          background: #050505;
        }
        ::-webkit-scrollbar-thumb {
          background: #c23b3b;
          border-radius: 10px;
        }

        @media (max-width: 768px) {
          .stone-texture {
            background-attachment: fixed;
          }
        }
      `}</style>
    </div>
  );
}
