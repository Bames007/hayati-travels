import type { Metadata } from "next";
import "./globals.css";
import {
  serif,
  sans,
  BRAND_NAME,
  BRAND_SLOGAN,
  COLORS,
} from "@/app/utils/constant";

export const metadata: Metadata = {
  title: {
    default: `${BRAND_NAME} | ${BRAND_SLOGAN}`,
    template: `%s | ${BRAND_NAME}`,
  },
  description:
    "Travel itineraries and luxury tour management for the discerning global traveler.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} h-full antialiased scroll-smooth`}
    >
      <body
        className="min-h-full flex flex-col transition-colors duration-500"
        style={{
          backgroundColor: COLORS.paper, // Prevents white flash on load
          color: COLORS.slate,
        }}
      >
        {/* The Grain Overlay (Global) */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[9999] bg-[url('/grain.png')] mix-blend-multiply" />

        {/* Main Content Area */}
        <div className="relative flex-1 flex flex-col">{children}</div>

        {/* Global Modal/Portal Anchor */}
        <div id="modal-root" />
      </body>
    </html>
  );
}
