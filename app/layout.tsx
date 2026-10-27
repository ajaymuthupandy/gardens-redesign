import type { Metadata, Viewport } from "next";
import { Cinzel } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Seed Gardens — A Boutique Wellness Villa · Retreats in Bali",
  description:
    "A boutique yoga and wellness villa in Kerobokan, Bali. Host or join a retreat with 11 rooms, two pools, four practice spaces and farm-to-table cuisine.",
};

export const viewport: Viewport = {
  themeColor: "#1c1c1c",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={cinzel.variable}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
