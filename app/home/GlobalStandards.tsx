"use client";

import { serif } from "@/app/utils/constant";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const stats = [
  { label: "Destinations", value: "140", suffix: "+" },
  { label: "Private Fleets", value: "24", suffix: "" },
  { label: "Expert Guides", value: "300", suffix: "+" },
  { label: "Client Satisfaction", value: "99", suffix: "%" },
];

export default function HayatiGlobalStandard() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const xOffset = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  return (
    <section
      ref={containerRef}
      className="bg-[#0F1115] py-32 px-6 md:px-16 relative overflow-hidden text-[#FDFBF7]"
    >
      {/* Moving Background Text for Micro-Interaction */}
      <motion.div
        style={{ x: xOffset }}
        className="absolute top-10 left-0 whitespace-nowrap opacity-[0.02] select-none pointer-events-none"
      >
        <span className={`${serif.className} text-[20vw] uppercase`}>
          Excellence Heritage Discovery
        </span>
      </motion.div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12">
          <div className="overflow-hidden">
            <motion.span
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              className="text-[10px] font-black uppercase tracking-[0.6em] text-[#C23B3B] mb-6 block"
            >
              Global Operations
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className={`${serif.className} text-6xl md:text-8xl tracking-tighter leading-[0.9]`}
            >
              The Gold <br /> <span className="italic">Standard.</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="max-w-md border-l border-[#C23B3B]/30 pl-8"
          >
            <p className="text-stone-400 text-sm md:text-base leading-relaxed font-light">
              We don't just move people; we orchestrate moments. By maintaining
              a 1:1 specialist-to-client ratio, Hayati ensures that your global
              footprint is as seamless as it is significant.
            </p>
          </motion.div>
        </div>

        {/* Interactive Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 overflow-hidden">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ backgroundColor: "rgba(194, 59, 59, 0.05)" }}
              className="bg-[#0F1115] p-10 flex flex-col group cursor-default transition-colors duration-500"
            >
              <div className="flex items-baseline gap-1">
                <motion.span
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1, type: "spring" }}
                  viewport={{ once: true }}
                  className={`${serif.className} text-5xl md:text-7xl group-hover:text-[#C23B3B] transition-colors duration-500`}
                >
                  {stat.value}
                </motion.span>
                <span className="text-2xl text-[#C23B3B]">{stat.suffix}</span>
              </div>
              <span className="text-[9px] uppercase tracking-[0.4em] text-stone-500 font-bold mt-4 group-hover:translate-x-2 transition-transform duration-500">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
