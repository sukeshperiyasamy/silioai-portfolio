import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SILIOAI — Multilingual AI Telephone Receptionist (Project Showcase)",
  description:
    "Engineering showcase for SILIOAI: a locally tested multilingual AI telephone receptionist connecting BSNL SIP/Asterisk calls to Python, FastAPI, Google Gemini Live, and a Next.js CRM dashboard.",
  openGraph: {
    title: "SILIOAI — Multilingual AI Telephone Receptionist",
    description:
      "Built for real telephone calls over Asterisk/SIP, AudioSocket, FastAPI, and Google Gemini Live. English, Tamil, Tanglish, Hindi, and Hinglish.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F8F7F4] text-slate-900 antialiased">{children}</body>
    </html>
  );
}
