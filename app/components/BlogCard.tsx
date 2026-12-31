import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface BlogCardProps {
  post: any;
}

export default function BlogCard({ post }: BlogCardProps) {
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Recently published";

  return (
    <Link href={`/blog/${post.slug.current}`} className="group block h-full">
      <article className="flex h-full min-h-[285px] flex-col rounded-2xl border border-border bg-background p-6 transition-colors hover:border-foreground sm:p-7">
        <div className="flex items-center justify-between border-b border-border pb-5">
          <time dateTime={post.publishedAt} className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{date}</time>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-all group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
            <ArrowUpRight size={15} />
          </span>
        </div>
        <div className="flex flex-1 flex-col py-6">
          <h2 className="mb-3 font-display text-xl font-semibold leading-tight tracking-[-0.035em] text-foreground sm:text-2xl">
            {post.title}
          </h2>
          <p className="line-clamp-4 text-sm leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
        </div>
        <div className="border-t border-border pt-4 text-xs font-medium text-foreground">Read article <span aria-hidden="true">↗</span></div>
      </article>
    </Link>
  );
}
