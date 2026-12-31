import Link from "next/link";
import { ArrowUpRight, Github, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-6 pb-7 pt-16 md:pt-20">
        <div className="grid gap-12 border-b border-white/20 pb-14 md:grid-cols-[1.4fr_0.6fr_0.8fr] md:items-end">
          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">One good idea can go a long way</p>
            <h2 className="max-w-xl font-display text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl md:text-6xl">
              Have something<br className="hidden sm:block" /> in mind?
            </h2>
          </div>

          <Link href="/contact" className="group inline-flex w-fit items-center gap-3 rounded-full bg-background px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-neutral-200">
            Let&apos;s talk <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <div className="flex gap-3 md:justify-end">
            <Link aria-label="GitHub" href="https://github.com/Aashishar" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white/75 transition-colors hover:border-white hover:bg-white hover:text-foreground"><Github size={18} /></Link>
            <Link aria-label="YouTube" href="https://www.youtube.com/@aashish_png" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white/75 transition-colors hover:border-white hover:bg-white hover:text-foreground"><Youtube size={18} /></Link>
            <Link aria-label="X" href="https://x.com/aashish_png" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white/75 transition-colors hover:border-white hover:bg-white hover:text-foreground"><Twitter size={18} /></Link>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-7 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Aashish Aryal · Made in Nepal</p>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/projects" className="transition-colors hover:text-white">Work</Link>
            <Link href="/about" className="transition-colors hover:text-white">About</Link>
            <Link href="/blog" className="transition-colors hover:text-white">Writing</Link>
            <Link href="/privacy" className="transition-colors hover:text-white">Privacy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
