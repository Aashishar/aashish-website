import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BlogCard from "./BlogCard";

interface LatestPostsProps {
  posts: any[];
}

export default function LatestPosts({ posts }: LatestPostsProps) {
  return (
    <section className="border-t border-border py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 relative">

        <div className="mb-10 flex flex-col gap-6 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"><span className="h-px w-8 bg-foreground" />Notes and ideas</p>
            <h2 className="font-display text-4xl font-semibold leading-none tracking-[-0.05em] text-foreground md:text-6xl">
              From the desk
            </h2>
          </div>

          <Link
            href="/blog"
            className="group inline-flex w-fit items-center gap-2 border-b border-foreground pb-1 text-sm font-medium text-foreground transition-opacity hover:opacity-60"
          >
            All writing
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post._id} post={post} />
          ))}
        </div>

      </div>
    </section>
  );
}
