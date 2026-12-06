import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Animall Bhai — Product Case Study & Visual-First Mobile Prototype",
  description:
    "Senior Product Designer assignment for Animall Bhai: increasing repeat consultations among quarterly subscribers from 5% to 50% through a visual-first, voice-assisted care loop.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#F8FAFC] text-[#0F172A] font-sans selection:bg-emerald-100 selection:text-emerald-950">
        {children}
      </body>
    </html>
  );
}
