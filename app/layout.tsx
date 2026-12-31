import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Link from "next/link";
import Footer from "./components/Footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Aashish Aryal | Full Stack Developer & Creator",
  description:
    "Aashish Aryal is a Full Stack Developer from Nepal building accessible, pixel-perfect web and mobile experiences with Flutter, Node.js, and more.",
      verification: {
    google: "jqx7u_jYUPSr3h7xGCLwMkZv2yEo-FD1A0X9BMEdDTw",
  },
};



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body
        suppressHydrationWarning={true}
        className="font-sans bg-background text-foreground min-h-screen flex flex-col antialiased"
      >
        {/* HEADER */}
        <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 md:h-[4.5rem]">
            <Link href="/" aria-label="Aashish Aryal home" className="group flex shrink-0 items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-xs font-bold text-background transition-transform group-hover:rotate-[-8deg]">A</span>
              <span className="hidden text-sm font-semibold tracking-tight text-foreground sm:inline">
                Aashish Aryal
              </span>
            </Link>

            <div className="flex items-center gap-2 text-[11px] font-medium text-muted-foreground sm:gap-4 sm:text-xs md:gap-7 md:text-sm">
              <Link href="/projects" className="transition-colors hover:text-foreground">Work</Link>
              <Link href="/about" className="transition-colors hover:text-foreground">About</Link>
              <Link href="/blog" className="transition-colors hover:text-foreground">Writing</Link>
              <Link href="/contact" className="rounded-full bg-foreground px-3.5 py-2 text-background transition-colors hover:bg-neutral-700 sm:px-4">Contact</Link>
            </div>
          </div>
        </nav>

        <main className="flex-grow">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
