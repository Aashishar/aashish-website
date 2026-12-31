import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Code2, Layers3, MapPin, Smartphone } from "lucide-react";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "Flutter App Developer & Founder",
  description:
    "Meet Aashish Aryal, a Kathmandu based mobile app developer and founder of Invis Labs, building Flutter apps, Android products, and web experiences.",
  path: "/about",
  keywords: ["mobile app developer Nepal", "Flutter developer Kathmandu", "Android app developer Nepal", "Invis Labs founder"],
});

const specialties = [
  {
    number: "01",
    icon: Smartphone,
    title: "Mobile products",
    description: "Cross platform apps built with Flutter, from the first flow to the final release.",
    tools: "Flutter · Firebase · Play Console",
  },
  {
    number: "02",
    icon: Code2,
    title: "Web experiences",
    description: "Clear, responsive websites and web apps that make the important things easy to find.",
    tools: "Next.js · React · Node.js",
  },
  {
    number: "03",
    icon: Layers3,
    title: "Product building",
    description: "Turning a rough idea into a focused product, then learning from the people who use it.",
    tools: "Idea · Design · Build · Ship",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <section className="mx-auto max-w-6xl px-6 pb-14 pt-16 md:pb-20 md:pt-24">
        <div className="grid gap-8 border-b border-border pb-10 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-14">
          <div>
            <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              <span className="h-px w-8 bg-foreground" /> About Aashish
            </p>
            <h1 className="font-display text-5xl font-semibold leading-[0.92] tracking-[-0.06em] text-foreground sm:text-6xl md:text-7xl">
              Curious by<br /><span className="italic">default.</span>
            </h1>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground md:justify-self-end md:text-lg">
            I&apos;m Aashish Aryal, a developer and founder from Nepal. I like taking ideas from a rough sketch to something real people can use.
          </p>
        </div>

        <div className="grid gap-10 py-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:py-16">
          <aside>
            <div className="relative mx-auto aspect-[0.88] max-w-sm overflow-hidden rounded-2xl bg-muted md:mx-0">
              <Image src="/me.jpg" alt="Aashish Aryal" fill sizes="(max-width: 768px) 85vw, 360px" className="object-cover grayscale" />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2"><MapPin size={14} /> Kathmandu, Nepal</span>
              <span className="inline-flex items-center gap-2"><BriefcaseBusiness size={14} /> Founder, Invis Labs</span>
            </div>
          </aside>

          <div className="self-center">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">A little context</p>
            <h2 className="mb-6 max-w-2xl font-display text-3xl font-semibold leading-[1.05] tracking-[-0.045em] text-foreground sm:text-4xl md:text-5xl">
              I care about making technology feel simple and useful.
            </h2>
            <div className="max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                I&apos;m a full stack developer and product builder. My work spans mobile apps, web platforms, and the small details that make a product feel considered.
              </p>
              <p>
                At Invis Labs, I work across the whole process: shaping the idea, designing the experience, building the product, and getting it into people&apos;s hands. I&apos;ve shipped seven apps that have reached more than 800,000 downloads.
              </p>
              <p>
                I&apos;m happiest when a messy problem becomes a clear experience, and when the finished thing helps someone get where they meant to go.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/projects" className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-colors hover:bg-neutral-700">
                See what I&apos;ve built <ArrowUpRight size={16} />
              </Link>
              <a href="mailto:itsmeaashisharyal@gmail.com" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-foreground">
                Get in touch
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-foreground py-10 text-background md:py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-7 px-6 md:grid-cols-4 md:gap-10">
          {[
            ["07", "Apps shipped"],
            ["800K+", "Downloads"],
            ["01", "Studio founded"],
            ["∞", "Things left to learn"],
          ].map(([value, label]) => (
            <div key={label}>
              <p className="font-display text-3xl font-semibold tracking-[-0.04em] md:text-4xl">{value}</p>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-white/55 md:text-[10px]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-10 flex flex-col gap-4 border-b border-border pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"><span className="h-px w-8 bg-foreground" />How I can help</p>
            <h2 className="font-display text-4xl font-semibold leading-none tracking-[-0.05em] text-foreground md:text-6xl">What I do</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">A few ways I help turn good ideas into products people can use.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {specialties.map(({ number, icon: Icon, title, description, tools }) => (
            <article key={number} className="group rounded-2xl border border-border p-6 transition-colors hover:border-foreground md:p-7">
              <div className="mb-12 flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground">/{number}</span>
                <Icon size={20} strokeWidth={1.5} className="text-foreground" />
              </div>
              <h3 className="mb-3 font-display text-xl font-semibold tracking-[-0.03em] text-foreground">{title}</h3>
              <p className="mb-6 min-h-16 text-sm leading-relaxed text-muted-foreground">{description}</p>
              <p className="border-t border-border pt-4 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{tools}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-muted/50">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:py-20">
          <div>
            <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"><span className="h-px w-8 bg-foreground" />The path so far</p>
            <h2 className="font-display text-4xl font-semibold leading-[0.98] tracking-[-0.05em] text-foreground md:text-5xl">Built by<br /><span className="italic">doing.</span></h2>
          </div>
          <div className="divide-y divide-border">
            <div className="grid gap-2 py-6 sm:grid-cols-[150px_1fr] sm:gap-8 sm:py-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Now · Invis Labs</p>
              <div>
                <h3 className="mb-2 font-display text-xl font-semibold tracking-[-0.03em] text-foreground">Founder &amp; product builder</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">Building and shipping mobile apps and digital products, from the first idea through launch and iteration.</p>
              </div>
            </div>
            <div className="grid gap-2 py-6 sm:grid-cols-[150px_1fr] sm:gap-8 sm:py-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Along the way</p>
              <div>
                <h3 className="mb-2 font-display text-xl font-semibold tracking-[-0.03em] text-foreground">Independent developer</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">Working across web and mobile engineering, with a focus on reliable foundations and thoughtful interfaces.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
