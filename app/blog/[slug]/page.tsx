import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { ServiceArt } from "@/components/ServiceArt";
import { PostCard } from "@/components/blog/PostCard";
import { formatDate, getPost, posts, readMinutes, type Block } from "@/lib/blog";
import { getService } from "@/lib/services";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/url";
import "@/components/blog/blog.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.date, url: `/blog/${post.slug}` },
  };
}

function Body({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h2":
            return <h2 key={i}>{b.text}</h2>;
          case "ul":
            return <ul key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>;
          case "ol":
            return <ol key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ol>;
          case "quote":
            return <blockquote key={i}><p>{b.text}</p></blockquote>;
          case "tip":
            return (
              <aside key={i} className="post-tip">
                <b>{b.title}</b>
                <p>{b.text}</p>
              </aside>
            );
          default:
            return <p key={i}>{b.text}</p>;
        }
      })}
    </>
  );
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const service = getService(post.service);
  const idx = posts.indexOf(post);
  const more = [1, 2, 3].map((k) => posts[(idx + k) % posts.length]);
  const minutes = readMinutes(post);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
  };

  return (
    <main id="main">
      <article>
        <header className="page-hero post-hero">
          <div className="container post-wrap">
            <nav className="crumbs fade-up" aria-label="Breadcrumb">
              <Link prefetch={false} href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link prefetch={false} href="/blog">Blog</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{post.category}</span>
            </nav>
            <span className="eyebrow fade-up" style={{ "--d": "60ms" } as React.CSSProperties}>{post.category}</span>
            <h1 className="post-title fade-up" style={{ "--d": "120ms" } as React.CSSProperties}>{post.title}</h1>
            <p className="lead fade-up" style={{ "--d": "200ms" } as React.CSSProperties}>{post.excerpt}</p>
            <p className="post-meta fade-up" style={{ "--d": "260ms" } as React.CSSProperties}>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>{minutes} min read</span>
              <span>Axel team</span>
            </p>
          </div>
        </header>

        <div className="container post-wrap">
          <div className="card post-cover" aria-hidden="true">
            <ServiceArt name={post.art} />
          </div>
          <div className="post-body">
            <Body blocks={post.body} />
          </div>

          {service ? (
            <aside className="card post-service" aria-label="Related service">
              <span className="icon-box"><Icon name={service.icon} /></span>
              <div>
                <span className="post-service__label">How we can help</span>
                <h2 className="h3">{service.title}</h2>
                <p>{service.short}</p>
                <div className="actions">
                  <Link prefetch={false} href={`/contact?service=${service.slug}`} className="btn">
                    Discuss your project <Icon name="arrow" />
                  </Link>
                  <Link prefetch={false} href={`/services/${service.slug}`} className="btn btn--ghost">
                    About this service
                  </Link>
                </div>
              </div>
            </aside>
          ) : null}
        </div>
      </article>

      <section className="section section--alt post-more">
        <div className="container">
          <div className="head">
            <div>
              <span className="eyebrow">Keep reading</span>
              <h2 className="h2">More from the blog</h2>
            </div>
            <Link prefetch={false} href="/blog" className="btn btn--ghost">
              All articles <Icon name="arrow" />
            </Link>
          </div>
          <Reveal className="post-grid post-grid--trio">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} heading="h3" />
            ))}
          </Reveal>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </main>
  );
}
