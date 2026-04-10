"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { serif, sans } from "@/app/utils/constant";
import { Send, Mail, Globe, ArrowUpRight } from "lucide-react";
import { useRef } from "react";

export default function HayatiContact() {
  const containerRef = useRef(null);

  // Re-using the same scroll logic from the Experience section for the background
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <section
      ref={containerRef}
      className="relative py-20 md:py-32 lg:py-40 px-4 md:px-12 lg:px-24 bg-[#E7E5E4] overflow-hidden min-h-screen flex items-center"
    >
      {/* IDENTICAL BACKGROUND FROM EXPERIENCE SECTION */}
      <div className="absolute inset-0 opacity-[0.25] pointer-events-none mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]" />

      {/* Background Motif: Matching the Experience Geometry */}
      <motion.div
        style={{ rotate }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none"
      >
        <svg
          width="1000"
          height="1000"
          className="w-[800px] h-[800px] lg:w-[1500px] lg:h-[1500px] text-slate-950"
          viewBox="0 0 100 100"
        >
          <circle
            cx="50"
            cy="50"
            r="49"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.05"
          />
          <circle
            cx="50"
            cy="50"
            r="30"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.05"
            strokeDasharray="1 2"
          />
          {[...Array(24)].map((_, i) => (
            <line
              key={i}
              x1="50"
              y1="2"
              x2="50"
              y2="10"
              transform={`rotate(${i * 15} 50 50)`}
              stroke="currentColor"
              strokeWidth="0.1"
            />
          ))}
        </svg>
      </motion.div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 relative z-10 w-full">
        {/* Left Column: Editorial Content */}
        <div className="lg:col-span-5 flex flex-col justify-center text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-10"
          >
            <div>
              <span
                className={`${sans.className} text-[#A33B3B] text-[10px] md:text-[12px] font-black uppercase tracking-[0.6em] block mb-6`}
              >
                Official Correspondence
              </span>
              <h2
                className={`${serif.className} text-6xl md:text-8xl lg:text-9xl text-slate-950 uppercase font-bold tracking-tighter leading-[0.85] mb-8`}
              >
                Establish <br />
                <span className="italic font-light text-slate-900/30">
                  Registry.
                </span>
              </h2>
              <p
                className={`${sans.className} text-slate-700 text-base md:text-lg leading-relaxed max-w-md mx-auto lg:ml-0 font-medium`}
              >
                Our expeditions are strictly limited and curated by hand.
                Inquire to initiate your private drafting process.
              </p>
            </div>

            {/* Mobile Responsive Contact Cards */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-6 items-center lg:items-start justify-center">
              <ContactLink
                icon={<Mail size={20} />}
                label="Inquiry Line"
                value="ADMIN@HAYATI.TRAVEL"
              />
              <ContactLink
                icon={<Globe size={20} />}
                label="Bureau Headquarters"
                value="KANO, NIGERIA"
              />
            </div>
          </motion.div>
        </div>

        {/* Right Column: Premium Inquiry Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-7"
        >
          <div className="bg-[#F5F5F4] p-8 md:p-14 lg:p-20 rounded-[3rem] md:rounded-[4rem] shadow-[0_40px_100px_-20px_rgba(28,25,23,0.12)] border border-white/40 relative overflow-hidden">
            {/* The Heritage Stamp - Positioned for Tablet/Desktop */}
            <div className="hidden sm:flex absolute top-12 right-12 w-28 h-28 border-2 border-double border-[#A33B3B]/10 rounded-full items-center justify-center -rotate-12 select-none">
              <span
                className={`${sans.className} text-[9px] font-black text-[#A33B3B]/30 uppercase text-center leading-tight tracking-widest`}
              >
                Verified <br /> Private <br /> Access
              </span>
            </div>

            <form className="space-y-10 md:space-y-12 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                <InputField label="Identity" placeholder="Julian Thorne" />
                <InputField
                  label="Secure Channel"
                  placeholder="Email Address"
                />
              </div>

              <InputField
                label="Intended Horizon"
                placeholder="Which landscape calls to you?"
              />

              <div className="space-y-4">
                <label
                  className={`${sans.className} text-[10px] md:text-[11px] text-[#A33B3B] font-black uppercase tracking-[0.3em] block ml-1`}
                >
                  Detailed Mandate
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe the nature of your travel..."
                  className="w-full bg-[#E7E5E4]/40 border border-stone-200 rounded-2xl p-6 text-slate-950 text-base font-medium outline-none focus:border-[#A33B3B] transition-all placeholder:text-stone-400 resize-none shadow-inner"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.01, backgroundColor: "#020617" }}
                whileTap={{ scale: 0.99 }}
                className={`${sans.className} w-full py-7 md:py-9 bg-[#A33B3B] text-white text-[11px] md:text-[13px] font-black tracking-[0.6em] flex items-center justify-center gap-4 rounded-2xl transition-all shadow-xl shadow-[#A33B3B]/20 uppercase`}
              >
                Dispatch Request <Send size={18} />
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function InputField({
  label,
  placeholder,
}: {
  label: string;
  placeholder: string;
}) {
  return (
    <div className="space-y-4 w-full group">
      <label
        className={`${sans.className} text-[10px] md:text-[11px] text-[#A33B3B] font-black uppercase tracking-[0.3em] block ml-1 group-focus-within:translate-x-1 transition-transform`}
      >
        {label}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full bg-[#E7E5E4]/40 border border-stone-200 rounded-2xl px-6 py-5 text-slate-950 text-base font-bold outline-none focus:border-[#A33B3B] transition-all placeholder:text-stone-400 shadow-inner"
      />
    </div>
  );
}

function ContactLink({
  icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-5 group cursor-pointer w-full max-w-sm">
      <div className="w-14 h-14 shrink-0 rounded-2xl bg-white border border-stone-200 flex items-center justify-center group-hover:bg-[#A33B3B] group-hover:border-[#A33B3B] transition-all duration-500 shadow-sm">
        <span className="text-slate-950 group-hover:text-white transition-colors">
          {icon}
        </span>
      </div>
      <div className="text-left">
        <span
          className={`${sans.className} text-[10px] font-black text-[#A33B3B] uppercase tracking-widest block mb-1`}
        >
          {label}
        </span>
        <span
          className={`${sans.className} text-sm md:text-base font-black text-slate-950 flex items-center gap-2`}
        >
          {value}{" "}
          <ArrowUpRight
            size={14}
            className="opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all"
          />
        </span>
      </div>
    </div>
  );
}
