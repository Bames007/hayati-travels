"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useSpring,
  useScroll,
  useTransform,
} from "framer-motion";
import { X, ArrowRight, Star } from "lucide-react";
import { serif, sans } from "@/app/utils/constant";

const TOURS = [
  {
    id: "01",
    name: "Java Peaks",
    location: "Indonesia",
    rating: "4.9",
    price: "$2,400",
    img: "https://images.unsplash.com/photo-1534008897995-27a23e859048?q=80&w=1000",
    desc: "Witness the electric blue fires of Ijen and the ancient mist of Bromo's caldera.",
  },
  {
    id: "02",
    name: "Kyoto Zen",
    location: "Japan",
    rating: "5.0",
    price: "$3,100",
    img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1000",
    desc: "Stroll through the 10,000 torii gates and retreat to a private riverside ryokan.",
  },
  {
    id: "03",
    name: "Azure Skyline",
    location: "Dubai",
    rating: "4.8",
    price: "$5,200",
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1000",
    desc: "Experience desert luxury with private falconry and penthouse views of the Burj.",
  },
  {
    id: "04",
    name: "Nordic Light",
    location: "Iceland",
    rating: "4.9",
    price: "$4,500",
    img: "https://images.unsplash.com/photo-1520635360276-79f3dbd809f6?q=80&w=1000",
    desc: "Bathe in the Blue Lagoon and chase the Aurora Borealis from a glass-domed lodge.",
  },
  {
    id: "05",
    name: "Amalfi Blue",
    location: "Italy",
    rating: "5.0",
    price: "$6,000",
    img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1000",
    desc: "Sail the Tyrrhenian Sea and dine on lemon-infused delicacies in cliffside Positano.",
  },
  {
    id: "06",
    name: "Sahara Gold",
    location: "Morocco",
    rating: "4.9",
    price: "$3,800",
    img: "https://images.unsplash.com/photo-1539186607619-df476afe6ff1?q=80&w=1000",
    desc: "Glamp under the stars in Erg Chebbi and navigate the golden labyrinth of Fes.",
  },
  {
    id: "07",
    name: "Patagonia Edge",
    location: "Chile",
    rating: "5.0",
    price: "$5,500",
    img: "https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?q=80&w=1000",
    desc: "Trek through Torres del Paine and witness the thunderous calving of the Grey Glacier.",
  },
  {
    id: "08",
    name: "Serengeti Migration",
    location: "Tanzania",
    rating: "5.0",
    price: "$7,200",
    img: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1000",
    desc: "Follow the Great Migration by hot air balloon and dine privately in the bush.",
  },
  {
    id: "09",
    name: "Santorini Sunset",
    location: "Greece",
    rating: "4.9",
    price: "$4,800",
    img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1000",
    desc: "Live in a luxury caldera cave dwelling and sail the Cyclades on a private catamaran.",
  },
  {
    id: "10",
    name: "Andean Soul",
    location: "Peru",
    rating: "5.0",
    price: "$5,900",
    img: "https://images.unsplash.com/photo-1534008897995-27a23e859048?fm=jpg&q=60&w=3000&auto=format&fit=crop",
    desc: "Experience the Sacred Valley in a transparent glass pod and explore private Incan trails.",
  },
];

export default function HayatiTourCollection() {
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const springX = useSpring(0, { stiffness: 50, damping: 20 });
  const springY = useSpring(0, { stiffness: 50, damping: 20 });

  useEffect(() => {
    setIsMounted(true);
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);

    if (focusedId) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    const handleMove = (e: MouseEvent) => {
      if (window.innerWidth >= 1024) {
        springX.set((e.clientX / window.innerWidth - 0.5) * 40);
        springY.set((e.clientY / window.innerHeight - 0.5) * 40);
      }
    };

    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMove);
      document.body.style.overflow = "unset";
    };
  }, [springX, springY, focusedId]);

  const getDesktopTransform = (index: number, total: number) => {
    if (!isMounted) return { x: 0, y: 0, rotate: 0 };
    const mid = (total - 1) / 2;
    const offset = index - mid;
    return {
      x: offset * 110,
      y: Math.pow(Math.abs(offset), 1.5) * 15,
      rotate: offset * 8,
    };
  };

  return (
    <section className="relative min-h-[100svh] w-full bg-[#E7E5E4] flex flex-col items-center justify-center overflow-hidden select-none">
      <div className="absolute inset-0 opacity-[0.2] pointer-events-none mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />

      <AnimatePresence>
        {!focusedId && (
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-12 lg:top-[10vh] z-10 text-center px-6"
          >
            <motion.div style={!isMobile ? { x: springX, y: springY } : {}}>
              <span
                className={`${sans.className} text-[#A33B3B] text-[10px] md:text-[12px] font-black uppercase tracking-[0.8em] mb-4 block`}
              >
                Tour Collection
              </span>
              <h2
                className={`${serif.className} text-6xl md:text-8xl lg:text-[9rem] text-slate-950 uppercase font-bold tracking-tighter leading-[0.8]`}
              >
                Discovery
              </h2>
            </motion.div>
          </motion.header>
        )}
      </AnimatePresence>

      {isMobile ? (
        <div
          ref={scrollRef}
          className="w-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar pt-32 pb-12 px-[15vw] gap-6"
        >
          {TOURS.map((tour) => (
            <MobileCard
              key={tour.id}
              tour={tour}
              scrollRef={scrollRef}
              onClick={() => setFocusedId(tour.id)}
            />
          ))}
        </div>
      ) : (
        <div className="relative w-full h-full flex items-center justify-center pt-[15vh]">
          {TOURS.map((tour, index) => (
            <motion.div
              key={tour.id}
              layoutId={`card-${tour.id}`}
              onClick={() => setFocusedId(tour.id)}
              className="absolute w-[300px] h-[420px] cursor-pointer group rounded-[2.5rem] overflow-hidden shadow-2xl"
              style={{ zIndex: index }}
              whileHover={{ y: -40, zIndex: 50 }}
              animate={
                focusedId
                  ? { opacity: 0 }
                  : { ...getDesktopTransform(index, TOURS.length), opacity: 1 }
              }
              transition={{ type: "spring", stiffness: 40, damping: 18 }}
            >
              <CardContent tour={tour} />
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {focusedId && (
          <Modal
            tour={TOURS.find((t) => t.id === focusedId)!}
            onClose={() => setFocusedId(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function Modal({ tour, onClose }: { tour: any; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-950/90 backdrop-blur-2xl p-0 md:p-8 lg:p-12"
    >
      <div className="absolute inset-0" onClick={onClose} />
      <motion.div
        layoutId={`card-${tour.id}`}
        transition={{ type: "spring", stiffness: 50, damping: 15 }}
        className="relative w-full h-full max-w-7xl max-h-[100svh] md:max-h-[90vh] bg-[#F5F5F4] md:rounded-[3rem] overflow-hidden flex flex-col lg:flex-row shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-[1001] p-4 bg-slate-950 text-white rounded-full hover:bg-[#A33B3B] transition-colors shadow-xl"
        >
          <X size={24} />
        </button>

        <div className="w-full lg:w-1/2 h-[40%] lg:h-full relative overflow-hidden">
          <motion.img
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src={tour.img}
            className="w-full h-full object-cover"
            alt={tour.name}
          />
          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-950/90 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8 lg:bottom-16 lg:left-16">
            <span
              className={`${sans.className} text-[#A33B3B] text-[10px] md:text-[12px] font-black uppercase tracking-[0.4em]`}
            >
              {tour.location}
            </span>
            <h2
              className={`${serif.className} text-4xl md:text-6xl lg:text-8xl text-white font-bold uppercase tracking-tighter mt-2`}
            >
              {tour.name}
            </h2>
          </div>
        </div>

        <div className="flex-1 p-8 lg:p-20 overflow-y-auto bg-[#F5F5F4] flex flex-col">
          <div className="flex-1 space-y-10">
            <div>
              <h4
                className={`${serif.className} italic text-2xl lg:text-3xl text-slate-900`}
              >
                The Mandate
              </h4>
              <p
                className={`${sans.className} text-slate-600 mt-6 leading-relaxed text-base lg:text-lg`}
              >
                {tour.desc}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 bg-stone-200/50 rounded-3xl border border-stone-300/30">
                <span className="block text-[10px] uppercase font-black text-stone-400 tracking-widest mb-1">
                  Entry Price
                </span>
                <span className="text-3xl font-black text-slate-950 tracking-tight">
                  {tour.price}
                </span>
              </div>
              <div className="p-6 bg-[#A33B3B]/5 rounded-3xl border border-[#A33B3B]/10 flex items-center gap-4">
                <div className="w-10 h-10 bg-[#A33B3B] rounded-full flex items-center justify-center text-white">
                  <Star size={18} fill="currentColor" />
                </div>
                <span
                  className={`${sans.className} text-[11px] font-black uppercase text-slate-800 tracking-wider`}
                >
                  Heritage <br /> Experience
                </span>
              </div>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`${sans.className} w-full py-7 mt-12 bg-slate-950 text-white rounded-2xl text-[12px] font-black uppercase tracking-[0.6em] flex items-center justify-center gap-4 hover:bg-[#A33B3B] transition-all shadow-2xl shadow-black/20`}
          >
            Initiate Booking <ArrowRight size={18} />
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function MobileCard({ tour, scrollRef, onClick }: any) {
  const cardRef = useRef(null);
  const { scrollXProgress } = useScroll({
    container: scrollRef,
    target: cardRef,
    offset: ["start end", "center center", "end start"],
  });
  const scale = useTransform(scrollXProgress, [0, 0.5, 1], [0.85, 1.05, 0.85]);
  const opacity = useTransform(scrollXProgress, [0, 0.5, 1], [0.6, 1, 0.6]);

  return (
    <motion.div
      ref={cardRef}
      style={{ scale, opacity }}
      onClick={onClick}
      className="min-w-[70vw] md:min-w-[45vw] h-[50vh] md:h-[60vh] snap-center relative rounded-[2.5rem] overflow-hidden shadow-2xl"
    >
      <CardContent tour={tour} />
    </motion.div>
  );
}

function CardContent({ tour }: { tour: any }) {
  return (
    <div className="relative w-full h-full">
      <img
        src={tour.img}
        className="w-full h-full object-cover"
        alt={tour.name}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
      <div className="absolute bottom-8 left-8 right-8">
        <p
          className={`${sans.className} text-[#A33B3B] text-[10px] font-black uppercase tracking-widest mb-1`}
        >
          {tour.location}
        </p>
        <h3
          className={`${serif.className} text-3xl font-bold text-white uppercase tracking-tighter leading-none`}
        >
          {tour.name}
        </h3>
      </div>
    </div>
  );
}
