"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { serif } from "@/app/utils/constant";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What defines a Hayati journey?",
    answer:
      "Every itinerary is crafted from a blank canvas. We don't believe in packages; we believe in narratives. Your journey is designed around your personal interests, pace, and the hidden nuances of your destination.",
  },
  {
    question: "How do you handle global security and logistics?",
    answer:
      "We maintain a 24/7 concierge network across six continents. From private aviation clearances to secure ground transport, our logistics team operates with military precision and absolute discretion.",
  },
  {
    question: "Can you arrange access to closed-to-public sites?",
    answer:
      "Our heritage lies in access. Whether it is a private dinner at a historical monument or a guided tour of a restricted nature reserve, our local relations allow us to open doors usually kept closed.",
  },
];

export default function HayatiFAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#F2EFE9] py-24 px-6 md:px-16 border-t border-black/5">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side: Header */}
        <div className="lg:col-span-4">
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[#C23B3B] mb-4 block">
            Information
          </span>
          <h2
            className={`${serif.className} text-4xl md:text-5xl text-[#0F1115] leading-tight`}
          >
            Common <br /> Inquiries
          </h2>
          <p className="text-stone-500 text-sm mt-6 max-w-sm leading-relaxed">
            Everything you need to know before embarking on your next global
            expedition with Hayati.
          </p>
        </div>

        {/* Right Side: Accordion */}
        <div className="lg:col-span-8 flex flex-col border-t border-black/10">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-black/10">
              <button
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                className="w-full py-8 flex items-center justify-between text-left group"
              >
                <span
                  className={`${serif.className} text-xl md:text-2xl text-[#0F1115] group-hover:text-[#C23B3B] transition-colors`}
                >
                  {faq.question}
                </span>
                <div className="bg-[#0F1115] p-2 rounded-full text-white">
                  {activeIndex === i ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </button>

              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-stone-600 text-[15px] leading-relaxed max-w-2xl">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
