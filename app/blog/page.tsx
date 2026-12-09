import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { PostCard } from "@/components/blog/PostCard";
import { posts } from "@/lib/blog";
import "@/components/blog/blog.css";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical articles on websites, CRM systems, mobile apps, domains, branding and automation for growing businesses, from the Axel Business Networks team.",
};

export default function BlogPage() {
  const [featured, ...rest] = posts;
  return (
    <main id="main">
      <PageHero
        eyebrow="Blog"
        trail={false}
        title={<>Notes on technology <span className="accent">that pays off</span></>}
        lead="Practical writing on websites, CRM, apps and the everyday IT behind a growing business. Short, honest and useful this week, not someday."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {/* first on screen: no reveal animation, so it is visible from the first paint */}
          <div className="post-featured">
            <PostCard post={featured} featured />
          </div>
          <Reveal className="post-grid">
            {rest.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </Reveal>
        </div>
      </section>
      <CtaBand
        title="Did one of these sound like your business?"
        text="Tell us what you're working on. We'll reply within one business day with questions, a plan and a fixed estimate."
      />
    </main>
  );
}
