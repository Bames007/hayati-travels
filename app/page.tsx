"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import Header from "./home/Header";
import Footer from "./home/Footer";
import HayatiHero from "./home/Hero";
import HayatiAbout from "./home/About";
import HayatiExperience from "./home/Experience";
import HayatiContact from "./home/Contact";
import HayatiFAQ from "./home/FAQ";
import HayatiGlobalStandard from "./home/GlobalStandards";
import { HayatiGallery } from "./home/Gallery";

export default function HayatiMainPage() {
  const containerRef = useRef(null);
  const [isScrollingUp, setIsScrollingUp] = useState(false);
  const [mounted, setMounted] = useState(false);
  const lastScrollY = useRef(0);

  const { scrollYProgress, scrollY } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 100,
    damping: 30,
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 25,
  });

  useEffect(() => {
    setMounted(true);
    return scrollY.on("change", (latest) => {
      const direction = latest < lastScrollY.current;
      if (direction !== isScrollingUp) setIsScrollingUp(direction);
      lastScrollY.current = latest;
    });
  }, [scrollY, isScrollingUp]);

  const planeY = useTransform(smoothProgress, [0, 1], ["0vh", "85vh"]);

  // Compute flight status directly to avoid useTransform with strings
  const flightStatus = (() => {
    const progress = smoothProgress.get();
    if (progress < 0.05) return "TAKEOFF";
    if (progress > 0.95) return "LANDED";
    return "EN ROUTE";
  })();

  return (
    <>
      <Header />

      <main
        ref={containerRef}
        className="relative bg-[#F2EFE9] w-full overflow-hidden pt-20"
      >
        {/* Flight tracker – only rendered after client mount to avoid hydration mismatches */}
        {mounted && (
          <div className="hidden lg:block fixed right-16 top-[7.5vh] h-[85vh] w-[1px] bg-black/5 z-[150]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {Array.from({ length: 20 }).map((_, i) => {
                // Generate deterministic values based on index, not random
                const height = 10 + ((i * 7) % 120);
                const left = (i - 10) * 3.5;
                const opacity = 0.03 + ((i * 5) % 12) / 100;
                return (
                  <motion.div
                    key={i}
                    className="absolute w-[0.5px] bg-black"
                    initial={{ y: -400 }}
                    animate={{ y: isScrollingUp ? [-400, 1200] : [1200, -400] }}
                    transition={{
                      duration: 0.8 + (i % 3) * 0.4,
                      repeat: Infinity,
                      ease: "linear",
                      delay: i * 0.08,
                    }}
                    style={{
                      left: `${left}px`,
                      height: `${height}px`,
                      opacity: opacity,
                    }}
                  />
                );
              })}
            </div>

            <motion.div
              style={{ y: planeY }}
              className="absolute -left-[160px] flex items-center gap-10"
            >
              <div className="flex flex-col items-end gap-1.5 font-mono">
                <div className="flex flex-col items-end">
                  <span className="text-[6px] font-bold tracking-[0.5em] text-black/30 uppercase">
                    Vector Path
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.1em] text-[#A33B3B]">
                    {isScrollingUp ? "NORTHBOUND" : "SOUTHBOUND"}
                  </span>
                </div>
                <div className="h-[1px] w-8 bg-black/10 my-1" />
                <div className="flex flex-col items-end">
                  <span className="text-[6px] font-bold tracking-[0.5em] text-black/30 uppercase">
                    Status
                  </span>
                  <motion.span
                    key={flightStatus}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-[9px] font-bold tracking-[0.2em] text-black uppercase"
                  >
                    {flightStatus}
                  </motion.span>
                </div>
              </div>
              <motion.div
                animate={{ rotate: isScrollingUp ? 0 : 180 }}
                transition={{ type: "spring", stiffness: 40, damping: 18 }}
              >
                <GuidedJetSVG
                  velocity={smoothVelocity.get()}
                  isScrollingUp={isScrollingUp}
                />
              </motion.div>
            </motion.div>
          </div>
        )}

        {/* PAGE SECTIONS WITH IDs FOR HEADER LINKS */}
        <section id="hero">
          <HayatiHero />
        </section>
        <section id="about">
          <HayatiAbout />
        </section>
        <section id="experiences">
          <HayatiExperience />
        </section>
        <HayatiGallery />
        <HayatiGlobalStandard />
        <HayatiFAQ />
        <section id="contact">
          <HayatiContact />
        </section>

        <div className="fixed inset-0 pointer-events-none opacity-[0.25] z-[190] bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] mix-blend-multiply" />
      </main>

      <Footer />
    </>
  );
}

function GuidedJetSVG({
  velocity,
  isScrollingUp,
}: {
  velocity: number;
  isScrollingUp: boolean;
}) {
  const vScale = Math.min(Math.abs(velocity) / 30, 70);

  return (
    <div className="relative flex flex-col items-center">
      <svg
        width="64"
        height="64"
        viewBox="0 0 24 24"
        fill="none"
        className="text-black drop-shadow-sm"
      >
        <path
          d="M12 2L11.5 6L11.2 12L11.2 18L10 21L12 20.5L14 21L12.8 18L12.8 12L12.5 6L12 2Z"
          fill="currentColor"
        />
        <path
          d="M11.2 11L2 14.5V16L11.2 13.5M12.8 11L22 14.5V16L12.8 13.5"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
        <path
          d="M10.5 17.5H11.5V19.5H10.5V17.5Z"
          fill="currentColor"
          opacity="0.8"
        />
        <path
          d="M12.5 17.5H13.5V19.5H12.5V17.5Z"
          fill="currentColor"
          opacity="0.8"
        />
        <path
          d="M9 21.5L12 20.5L15 21.5"
          stroke="currentColor"
          strokeWidth="0.6"
        />
      </svg>

      <div
        className={`absolute left-1/2 -translate-x-1/2 ${isScrollingUp ? "top-full mt-2" : "bottom-full mb-2 rotate-180"}`}
      >
        <div className="flex gap-14 justify-center">
          <motion.div
            animate={{ height: vScale * 0.8, opacity: vScale > 5 ? 0.3 : 0 }}
            className="w-[0.5px] bg-[#A33B3B]"
          />
          <motion.div
            animate={{ height: vScale, opacity: vScale > 10 ? 0.5 : 0 }}
            className="w-[1px] bg-[#A33B3B] blur-[0.5px]"
          />
          <motion.div
            animate={{ height: vScale * 0.8, opacity: vScale > 5 ? 0.3 : 0 }}
            className="w-[0.5px] bg-[#A33B3B]"
          />
        </div>
      </div>
    </div>
  );
}
