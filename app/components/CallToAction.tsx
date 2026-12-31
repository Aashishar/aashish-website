import { Mail } from "lucide-react";

export default function CallToAction() {
  return (
    <section className="bg-foreground py-20 text-background md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/55">Available for select projects</p>
          <h2 className="max-w-3xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-5xl md:text-7xl">
            Good work starts<br className="hidden sm:block" /> with a conversation.
          </h2>
        </div>
        <div className="md:pb-1">
          <a
            href="mailto:itsmeaashisharyal@gmail.com"
            className="group inline-flex h-12 items-center gap-3 rounded-full bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-neutral-200"
          >
            <span>Say hello</span>
            <Mail size={17} className="transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
