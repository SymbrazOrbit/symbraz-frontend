import type { Metadata } from "next";
import { Inter, Zen_Dots } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { QueryProvider } from "@/providers/query-provider";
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
    <html
      lang="en"
      className={`${inter.variable} ${zenDots.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-surface-bg font-sans text-text-primary antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <QueryProvider>{children}</QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}