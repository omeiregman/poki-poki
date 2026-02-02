import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import Link from "next/link";
import NavSearch from "@/components/layout/NavSearch";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Poki Poki",
  description: "Search and explore Pokemon",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${quicksand.className} antialiased`}>
        <nav className="sticky top-0 z-50 bg-navy/80 backdrop-blur-md border-b border-card-border">
          <div className="max-w-4xl mx-auto px-6 py-4 h-16 flex items-center justify-between gap-6">
            <Link href="/" className="text-accent font-bold text-xl shrink-0 leading-none">
              Poki Poki
            </Link>
            <NavSearch />
          </div>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
