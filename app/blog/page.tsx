import { client } from "@/sanity/lib/client";
import BlogCard from "../components/BlogCard";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "Mobile App Development Notes",
  description:
    "Notes from Aashish Aryal on Flutter, mobile app development, Firebase, Android, product design, and building apps in Nepal.",
  path: "/blog",
  keywords: [
    "mobile app development blog",
    "Flutter development",
    "Android app development",
    "Firebase tutorials",
    "app developer Nepal",
  ],
});

export const revalidate = 60;

async function getPosts() {
  const query = `*[_type == "post"] | order(publishedAt desc) {
    _id, 
    title,
    slug,
    publishedAt,
    "excerpt": array::join(string::split((pt::text(body)), "")[0..200], "") + "..."
  }`;
  return client.fetch(query);
}

export default async function BlogIndex() {
  const posts = await getPosts();

  return (
    <div className="min-h-screen relative overflow-hidden pt-20 pb-28">

      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* Page Header */}
        <div className="mb-14 grid gap-7 border-b border-border pb-10 md:grid-cols-[1.2fr_0.8fr] md:items-end md:gap-12">
          <div>
            <p className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"><span className="h-px w-8 bg-foreground" />Notes from the process</p>
            <h1 className="font-display text-5xl font-semibold leading-[0.95] tracking-[-0.055em] text-foreground sm:text-6xl md:text-7xl">
              Ideas worth<br /><span className="italic">sharing.</span>
            </h1>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground md:justify-self-end md:text-lg">
            Writing about what I&apos;m learning while building products, apps, and a small company in public.
          </p>
        </div>

        {/* Grid */}
        {posts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post: any) => <BlogCard key={post._id} post={post} />)}
          </div>
        ) : (
          <p className="border-y border-border py-12 text-muted-foreground">No articles yet. I&apos;ll have something to share soon.</p>
        )}

      </div>
    </div>
  );
}
