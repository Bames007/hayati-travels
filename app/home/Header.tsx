"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { serif } from "@/app/utils/constant";
import { ArrowRight, Plus } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Destinations", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Experiences", href: "#experiences" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[800] transition-all duration-500 ease-in-out bg-[#0F1115] ${
        scrolled || isOpen
          ? "py-4 border-b border-white/10 shadow-2xl"
          : "py-7 border-b border-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-16 flex items-end justify-between">
        {/* LOGO - Font size tuned for mobile */}
        <a
          href="#hero"
          className="relative z-[1100] group flex flex-col transition-transform active:scale-95"
        >
          <span
            className={`${serif.className} text-xl md:text-3xl tracking-tighter text-[#FDFBF7] leading-none`}
          >
            Hayati
          </span>
          <span className="text-[7px] md:text-[8px] uppercase tracking-[0.5em] text-[#C23B3B] font-black mt-1">
            Travels
          </span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden md:flex items-end gap-16 pb-1">
          <div className="flex items-center gap-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="group relative text-[10px] uppercase tracking-[0.3em] text-stone-400 hover:text-white transition-colors font-bold"
              >
                <span className="relative z-10">{link.name}</span>
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#C23B3B] transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="group flex items-center gap-3 bg-[#FDFBF7] text-[#0F1115] px-8 py-4 rounded-sm text-[10px] font-black uppercase tracking-[0.3em] transition-all hover:bg-[#C23B3B] hover:text-white"
          >
            Inquire
            <Plus
              size={14}
              className="group-hover:rotate-90 transition-transform duration-300"
            />
          </a>
        </div>

        {/* MOBILE TOGGLE - High Visibility White */}
        <button
          className="md:hidden relative z-[1100] w-10 h-10 flex flex-col justify-center items-end gap-2 outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
        >
          <motion.div
            animate={
              isOpen
                ? { rotate: 45, y: 5, width: "32px" }
                : { rotate: 0, y: 0, width: "32px" }
            }
            className="h-[2px] bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.2)]"
          />
          <motion.div
            animate={
              isOpen
                ? { rotate: -45, y: -5, width: "32px" }
                : { rotate: 0, y: 0, width: "20px" }
            }
            className="h-[2px] bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.2)]"
          />
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 bg-[#0F1115] z-[1000] md:hidden flex flex-col px-8 pt-36 pb-12"
          >
            {/* Subtle Texture to ensure background feels "solid" */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]" />

            <div className="relative z-10 flex flex-col h-full">
              <div className="flex flex-col gap-8">
                {navLinks.map((link, i) => (
                  <motion.a
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="group border-b border-white/5 pb-6 flex items-center justify-between"
                  >
                    <span
                      className={`${serif.className} text-4xl text-[#FDFBF7]`}
                    >
                      {link.name}
                    </span>
                    <ArrowRight size={22} className="text-[#C23B3B]" />
                  </motion.a>
                ))}
              </div>

              <div className="mt-auto">
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center py-6 bg-[#C23B3B] text-white text-[12px] font-black uppercase tracking-[0.4em] rounded-sm"
                >
                  Book Your Expedition
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
