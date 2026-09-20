import { RootProviders } from "@/providers/query-provider";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased bg-surface-bg text-text-primary" suppressHydrationWarning={true}>
        <RootProviders>{children}</RootProviders>
      </body>
    </html>
  );
}