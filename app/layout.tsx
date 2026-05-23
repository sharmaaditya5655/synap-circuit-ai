import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: "SynapCircuit — AI PCB Engineering Platform",
    template: "%s | SynapCircuit",
  },
  description:
    "SynapCircuit turns natural language hardware ideas into structured PCB systems, BOMs, netlists, validation notes, and PCB-ready outputs using AI.",
  keywords: [
    "SynapCircuit",
    "AI PCB",
    "PCB engineering",
    "electronics engineering",
    "AI hardware design",
    "ESP32 PCB",
    "KiCad export",
    "BOM generation",
    "netlist generation",
    "embedded systems",
  ],
  authors: [
    {
      name: "Aditya Sharma",
    },
  ],
  creator: "Aditya Sharma",
  openGraph: {
    title: "SynapCircuit — AI PCB Engineering Platform",
    description: "Turn hardware ideas into real PCB systems using AI.",
    type: "website",
    siteName: "SynapCircuit",
    images: [
      {
        url: "/synapcircuit-logo.png",
        width: 1200,
        height: 1200,
        alt: "SynapCircuit AI PCB Engineering Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SynapCircuit — AI PCB Engineering Platform",
    description: "Turn hardware ideas into real PCB systems using AI.",
    images: ["/synapcircuit-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}