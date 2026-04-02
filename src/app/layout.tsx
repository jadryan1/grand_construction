import type { Metadata } from "next";
import { Oswald, DM_Sans } from "next/font/google";
import "./globals.css";
import { config } from "@/config/client";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PhoneBar } from "@/components/layout/PhoneBar";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${config.businessName} | ${config.location}`,
  description: config.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${oswald.variable} ${dmSans.variable} h-full`}>
      <body className="min-h-full flex flex-col overflow-x-hidden" style={{ background: "var(--bg)", color: "var(--text)" }}>
        <Navbar />
        <main className="flex-grow pt-[80px] pb-14 md:pb-0">{children}</main>
        <Footer />
        <PhoneBar />
      </body>
    </html>
  );
}
