import Link from "next/link";
import { Icon } from "../Icon";
import { ServiceArt } from "../ServiceArt";
import { formatDate, readMinutes, type Post } from "@/lib/blog";

/** One article as a card: picture, category and reading time, title, excerpt. `featured` lays it out wide. */
export function PostCard({ post, heading: H = "h2", featured = false }: { post: Post; heading?: "h2" | "h3"; featured?: boolean }) {
  return (
    <Link prefetch={false} href={`/blog/${post.slug}`} className={`card post-card${featured ? " post-card--featured" : ""}`} data-stagger>
      <div className="post-card__art">
        <ServiceArt name={post.art} />
      </div>
      <div className="post-card__body">
        <p className="post-card__meta">
          <span className="tag">{post.category}</span>
          <span>{readMinutes(post)} min read</span>
        </p>
        <H className={featured ? "post-card__title post-card__title--lg" : "h3 post-card__title"}>{post.title}</H>
        <p className="post-card__excerpt">{post.excerpt}</p>
        <p className="post-card__foot">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="link">Read <Icon name="arrow" /></span>
        </p>
      </div>
    </Link>
  );
}
