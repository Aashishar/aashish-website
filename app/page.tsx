import { client } from "@/sanity/lib/client";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import LatestPosts from "./components/LatestPosts";
import CallToAction from "./components/CallToAction";
import ProjectCard from "./components/ProjectCard";
import { type PortfolioProject } from "./data/projects";

interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
  excerpt: string;
}

async function getData(): Promise<{ posts: Post[]; projects: PortfolioProject[] }> {
  const query = `{
    "posts": *[_type == "post"] | order(publishedAt desc)[0...3] {
      _id, title, slug, publishedAt,
      "excerpt": array::join(string::split((pt::text(body)), "")[0..150], "") + "..."
    },
    "projects": *[_type == "project" && featured == true] | order(featuredOrder asc, _createdAt asc)[0...4] {
      _id, title, description, category, link, linkLabel, github, featured, featuredOrder
    }
  }`;
  return client.fetch(query);
}

export const revalidate = 60;

export default async function Home() {
  const { posts, projects } = await getData();
  const allProjects = projects;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://www.aryalashish.com.np/#person",
        name: "Aashish Aryal",
        url: "https://www.aryalashish.com.np/",
        jobTitle: "Mobile App Developer and Founder",
        description:
          "Mobile app developer in Nepal building Flutter, Firebase, and Android products.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Kathmandu",
          addressCountry: "NP",
        },
        worksFor: {
          "@type": "Organization",
          name: "Invis Labs",
          url: "https://www.invislabs.com/",
        },
        knowsAbout: [
          "Mobile app development",
          "Flutter",
          "Firebase",
          "Android app development",
          "Full stack web development",
        ],
        sameAs: [
          "https://github.com/Aashishar",
          "https://www.youtube.com/@aashish_png",
          "https://x.com/aashish_png",
          "https://www.linkedin.com/in/aashisharyal/",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.aryalashish.com.np/#website",
        url: "https://www.aryalashish.com.np/",
        name: "Aashish Aryal",
        inLanguage: "en",
        publisher: { "@id": "https://www.aryalashish.com.np/#person" },
      },
    ],
  };

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <section className="relative overflow-hidden border-b border-border">
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <div>
              <p className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground mb-8">
                <span className="h-px w-8 bg-foreground" />
                Mobile app developer · Founder · Creator
              </p>
              <h1 className="mb-8 font-display text-[3.6rem] leading-[0.91] tracking-[-0.06em] text-foreground sm:text-7xl lg:text-[6.4rem]">
                I make<br /><span className="italic">ideas</span> real.
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed mb-9">
                I&apos;m Aashish Aryal, a mobile app developer in Nepal and founder of Invis Labs. I build Flutter and Firebase apps, Android products, and thoughtful digital experiences.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link href="/projects" className="group inline-flex items-center gap-3 bg-foreground text-background px-6 py-4 rounded-full text-sm font-medium hover:bg-neutral-700 transition-colors">
                  Explore my work <ArrowUpRight size={17} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
                <Link href="/about" className="inline-flex items-center gap-2 px-5 py-4 text-sm font-medium text-foreground hover:opacity-60 transition-opacity">
                  More about me <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[1.75rem] bg-foreground p-7 text-background sm:p-10 lg:min-h-[410px] lg:p-11">
              <div className="absolute -right-12 -top-16 select-none font-display text-[15rem] font-semibold leading-none tracking-[-0.12em] text-white/[0.06]" aria-hidden="true">A</div>
              <div className="relative flex h-full min-h-[300px] flex-col justify-between lg:min-h-[328px]">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">Aashish Aryal</p>
                    <p className="mt-2 text-sm text-white/80">Founder · Developer · Creator</p>
                  </div>
                  <span className="rounded-full border border-white/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/70">Nepal ↗</span>
                </div>
                <div className="my-10">
                  <p className="font-display text-6xl font-semibold leading-[0.9] tracking-[-0.06em] sm:text-7xl">Build it<br /><span className="italic">with care.</span></p>
                </div>
                <div className="grid grid-cols-2 gap-5 border-t border-white/20 pt-5">
                  <div><p className="text-2xl font-semibold tracking-tight">7</p><p className="mt-1 font-mono text-[9px] uppercase tracking-[0.15em] text-white/55">Apps shipped</p></div>
                  <div><p className="text-2xl font-semibold tracking-tight">800K+</p><p className="mt-1 font-mono text-[9px] uppercase tracking-[0.15em] text-white/55">Downloads</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-foreground text-background py-9">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/55">Tools I reach for</p>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm md:text-base font-medium text-white/90">
            <span>Flutter</span><span>Firebase</span><span>Node.js</span><span>Figma</span><span>GitHub</span><span>Premiere Pro</span>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-end gap-6 mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground mb-4">A few things I&apos;ve made</p>
              <h2 className="font-display text-4xl md:text-6xl leading-none tracking-[-0.04em] text-foreground">Selected work</h2>
            </div>
            <Link href="/projects" className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-foreground hover:opacity-60 transition-opacity">
              All projects <ArrowUpRight size={16} />
            </Link>
          </div>
          {allProjects.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {allProjects.map((project) => <ProjectCard key={project._id} project={project} />)}
            </div>
          ) : (
            <p className="text-muted-foreground py-12 border-y border-border">Projects are on the way. Check back soon.</p>
          )}
        </div>
      </section>

      {posts.length > 0 && <LatestPosts posts={posts} />}
      <CallToAction />
    </div>
  );
}
