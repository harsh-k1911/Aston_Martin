import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aston Martin Valkyrie | Beyond the Limit",
  description:
    "Experience the Aston Martin Valkyrie — a $3.5M hypercar born from Formula 1 aerodynamics, a 6.5L V12 hybrid engine producing 1,160 HP, and the genius of Adrian Newey.",
  openGraph: {
    title: "Aston Martin Valkyrie | Beyond the Limit",
    description:
      "A scroll-driven immersive experience showcasing the ultimate British hypercar.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${orbitron.variable} ${rajdhani.variable} bg-carbon-black text-ghost-white antialiased font-rajdhani`}
      >
        {children}
      </body>
    </html>
  );
}
