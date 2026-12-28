import Link from "next/link";
import { posts, type BlogPost } from "@/config/blog";
import { site } from "@/config/site";
import { Badge, Section, SectionHeading } from "./ui";

function PostArtwork({ post, large = false }: { post: BlogPost; large?: boolean }) {
  const color = post.category === "Portfolio"
    ? "from-violet-600 to-indigo-900"
    : post.category === "Programming"
      ? "from-teal-600 to-slate-900"
      : "from-blue-600 to-slate-900";
  return <div aria-hidden="true" className={`relative flex overflow-hidden bg-gradient-to-br ${color} p-6 text-white ${large ? "min-h-56 items-center sm:min-h-72" : "aspect-[16/8] items-center"}`}>
    <div className="absolute -top-16 -right-10 size-48 rounded-full border border-white/20" />
    <div className="absolute -right-5 -bottom-20 size-48 rounded-full border border-white/20" />
    <span className={`relative font-mono font-semibold tracking-tight ${large ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{post.label}</span>
  </div>;
}

export function BlogIndex() {
  const [featured, ...otherPosts] = posts;
  return <Section>
    <SectionHeading as="h1" eyebrow="Notes & ideas" title="Blog" description="Articles on programming, web development and building my portfolio." />
    <div className="mx-auto max-w-5xl">
      <p className="mb-4 text-sm font-semibold text-link">Featured article</p>
      <article className="overflow-hidden rounded-3xl border border-line bg-surface shadow-soft md:grid md:grid-cols-2">
        <PostArtwork post={featured} large />
        <div className="flex flex-col justify-center p-6 sm:p-9">
          <div className="flex items-center gap-3"><Badge>{featured.category}</Badge><span className="text-xs text-muted">{featured.readMinutes} min read</span></div>
          <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"><Link href={`/blog/${featured.slug}`} className="hover:text-link">{featured.title}</Link></h2>
          <p className="mt-3 leading-6 text-muted">{featured.summary}</p>
          <Link href={`/blog/${featured.slug}`} className="mt-5 font-semibold text-link hover:underline">Read article →</Link>
        </div>
      </article>
      <h2 className="mt-12 mb-5 text-2xl font-semibold tracking-tight">More articles</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {otherPosts.map((post) => <article key={post.slug} className="overflow-hidden rounded-3xl border border-line bg-surface shadow-soft">
          <PostArtwork post={post} />
          <div className="p-6">
            <div className="flex flex-wrap items-center gap-3"><Badge>{post.category}</Badge><span className="text-xs text-muted">{post.readMinutes} min read</span></div>
            <h3 className="mt-4 text-xl font-semibold tracking-tight"><Link href={`/blog/${post.slug}`} className="hover:text-link">{post.title}</Link></h3>
            <p className="mt-2 text-sm leading-6 text-muted">{post.summary}</p>
            <Link href={`/blog/${post.slug}`} className="mt-4 inline-block text-sm font-semibold text-link hover:underline">Read article →</Link>
          </div>
        </article>)}
      </div>
    </div>
  </Section>;
}

export function BlogArticle({ post }: { post: BlogPost }) {
  return <Section>
    <article className="mx-auto max-w-3xl">
      <Link href="/blog" className="text-sm font-semibold text-link hover:underline">← All articles</Link>
      <div className="mt-6 flex flex-wrap items-center gap-3"><Badge>{post.category}</Badge><span className="text-sm text-muted">{post.readMinutes} min read</span></div>
      <h1 className="text-title mt-5">{post.title}</h1>
      <p className="text-lead mt-4 text-muted">{post.summary}</p>
      <p className="mt-4 text-sm text-muted">By {site.name}</p>
      <div className="mt-8 overflow-hidden rounded-3xl"><PostArtwork post={post} large /></div>
      {post.sections.map((section) => <section key={section.heading} className="mt-9">
        <h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>
        {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-4 text-base leading-8 text-muted sm:text-lg">{paragraph}</p>)}
      </section>)}
      <div className="mt-10 border-t border-line pt-6">
        <Link href="/blog" className="font-semibold text-link hover:underline">← Back to blog</Link>
      </div>
    </article>
  </Section>;
}
