"use client";

import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#F9F7F2] border-t border-[#D6D3D1] pt-20 pb-10 relative z-[100]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-16">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex flex-col">
              <span className="text-3xl font-serif italic text-black">
                Hayati
              </span>
              <span className="text-[10px] uppercase tracking-[0.5em] -mt-1 text-[#78716c]">
                Travels
              </span>
            </div>
            <p className="text-[#a8a29e] text-[10px] uppercase tracking-[0.2em] leading-relaxed max-w-[300px]">
              Curating soulful journeys for the modern wanderer. Doza.
            </p>
          </div>

          {/* Social Media - Custom SVGs */}
          <div className="flex gap-8 items-center text-[#78716c]">
            <a href="#" className="hover:text-black transition-colors">
              <InstagramIcon />
            </a>
            <a href="#" className="hover:text-black transition-colors">
              <XIcon />
            </a>
            <a href="#" className="hover:text-black transition-colors">
              <GlobeIcon />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#E7E5E4] flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[9px] text-[#a8a29e] tracking-[0.3em] uppercase">
            © 2026 HAYATI TRAVELS GROUP. ALL RIGHTS RESERVED.
          </p>

          <a
            href="https://ebcomtechnologies.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2"
          >
            <span className="text-[9px] text-[#a8a29e] tracking-[0.3em] uppercase transition-colors group-hover:text-black">
              Made by
              <span className="font-bold ml-1 text-[#78716c] group-hover:text-black">
                EBCom Technologies
              </span>
            </span>
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-[#a8a29e] group-hover:text-black transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

// --- Custom SVG Components ---

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
  );
}
