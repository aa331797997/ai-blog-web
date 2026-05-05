import Link from "next/link"
import { Post, getCategoryName } from "@/lib/posts"

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/posts/${post.id}`} className="group block">
      <article className="rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
        <div className="mb-3 flex items-center gap-3 text-sm text-muted-foreground">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            {getCategoryName(post.category)}
          </span>
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.readTime}阅读</span>
        </div>
        <h2 className="mb-2 text-xl font-semibold text-foreground transition-colors group-hover:text-primary">
          {post.title}
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          {post.excerpt}
        </p>
      </article>
    </Link>
  )
}
