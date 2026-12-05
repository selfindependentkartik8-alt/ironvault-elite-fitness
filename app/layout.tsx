import type { Metadata } from "next";
import { Bebas_Neue, Barlow } from "next/font/google";
import "./globals.css";

const display = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const body = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "IronVault Elite Fitness | Premium Gym in Shimla",
  description:
    "IronVault Elite Fitness & Performance Centre on Mall Road, Shimla. Strength, weight loss, muscle gain, CrossFit, yoga and personal training with certified coaches since 2018.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${body.variable} bg-[#111111] font-[family-name:var(--font-body)] text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}