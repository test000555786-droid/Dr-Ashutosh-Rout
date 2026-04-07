import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyContact } from "@/components/layout/StickyContact";
import { CustomCursor } from "@/components/ui/CustomCursor";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.saishreehealthcare.in"),
  title: {
    template: "%s | Dr. Asutosh Rout – T.B. Chest & Asthma Specialist",
    default: "Dr. Asutosh Rout | T.B. Chest & Asthma Specialist | Cuttack",
  },
  description: "Dr. Asutosh Rout – MBBS, MD (Pulmonary Medicine) at Sai Shree Health Care, Cuttack. Expert care for Tuberculosis, Asthma, COPD, Pneumonia, Bronchiectasis.",
  keywords: ["pulmonologist Cuttack","asthma specialist Odisha","TB doctor Cuttack","chest specialist","Dr Asutosh Rout","Sai Shree Health Care"],
  openGraph: {
    type: "website",
    siteName: "Dr. Asutosh Rout – Sai Shree Health Care",
    title: "Dr. Asutosh Rout | T.B. Chest & Asthma Specialist",
    description: "Expert pulmonary care for TB, Asthma, COPD, Pneumonia & more. Sai Shree Health Care, Cuttack.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-[#FAFAF7] dark:bg-slate-950 text-ink dark:text-slate-100 transition-colors duration-300">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <StickyContact />
        <CustomCursor />
      </body>
    </html>
  );
}
