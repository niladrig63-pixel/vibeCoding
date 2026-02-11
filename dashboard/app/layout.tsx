import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sound Monitor Dashboard | IoT Sound Level Monitoring",
  description: "Real-time environmental noise monitoring system using ESP32 and cloud-based analytics",
  keywords: ["IoT", "sound monitoring", "noise level", "ESP32", "environmental monitoring"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
