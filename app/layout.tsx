import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const f0 = Cormorant_Garamond({ weight:["500","700"],style:["normal","italic"], subsets: ["latin"], variable: "--font-display", display: "swap" });
const f1 = Manrope({ weight:["400","600","700"], subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Shagun Lifafa: a wishlist for your wedding or housewarming",
  description: "List what you are saving for. Guests give shagun by UPI straight to you. The app never holds your money.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${f0.variable} ${f1.variable}`}>
      <body>{children}</body>
    </html>
  );
}
