import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BlueHelm | Dark Web Monitoring, Scout EASM & Core SIEM",
  description:
    "Detect leaked credentials, infostealer logs, ransomware leaks, and supply chain threats across the dark web with BlueHelm.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#030712] font-sans text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
