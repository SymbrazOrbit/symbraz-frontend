import type { Metadata } from "next";
import { Inter, Zen_Dots } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const zenDots = Zen_Dots({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-zen-dots",
});

export const metadata: Metadata = {
  title: "Symbraz Orbit — Learn. Teach. Hire. One account.",
  description:
    "One Symbraz Orbit account lets you learn from tutors, teach and consult, or hire experts — switch roles in a click, with one wallet and one dashboard shared across all of them.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${zenDots.variable}`}>
      <body className="bg-background font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
