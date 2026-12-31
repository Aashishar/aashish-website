import { client } from "@/sanity/lib/client";
import ProjectCard from "../components/ProjectCard";
import { removeLegacyProjects, type PortfolioProject } from "../data/projects";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "Mobile App Projects",
  description:
    "Explore mobile app projects built by Aashish Aryal and Invis Labs, including Flutter apps, Android products, and games published on Google Play.",
  path: "/projects",
  keywords: ["mobile apps made in Nepal", "Flutter projects", "Android app portfolio", "Google Play developer Nepal", "mobile app development portfolio"],
});

export const revalidate = 60;

async function getProjects() {
  return client.fetch(`
    *[_type == "project"] | order(_createdAt desc) {
      _id,
      title,
      description,
      category,
      link,
      linkLabel,
      github
    }
  `);
}

export default async function ProjectsPage() {
  const projects: PortfolioProject[] = await getProjects();
  const allProjects = removeLegacyProjects(projects);

  return (
    <div className="min-h-screen relative overflow-hidden pt-20 pb-28">

      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* Page Header */}
        <div className="mb-14 grid gap-7 border-b border-border pb-10 md:grid-cols-[1.2fr_0.8fr] md:items-end md:gap-12">
          <div>
            <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"><span className="h-px w-8 bg-foreground" />Selected work</p>
            <h1 className="font-display text-5xl font-semibold leading-[0.95] tracking-[-0.055em] text-foreground sm:text-6xl md:text-7xl">
              Built to<br /><span className="italic">be useful.</span>
            </h1>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground md:justify-self-end md:text-lg">
            Digital products made with care, from early sketches and experiments to apps used by people around the world.
          </p>
        </div>

        {/* Grid */}
        {allProjects.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {allProjects.map((project) => <ProjectCard key={project._id} project={project} />)}
          </div>
        ) : (
          <p className="border-y border-border py-12 text-muted-foreground">I&apos;m putting the finishing touches on this page. Check back soon.</p>
        )}

      </div>
    </div>
  );
}
