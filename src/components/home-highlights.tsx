import Link from "next/link";
import { posts } from "@/config/blog";
import { certificates, skills } from "@/config/portfolio-content";
import { Container } from "./ui";

function HighlightIcon({ kind }: { kind: "skills" | "certificates" | "dsa" | "blog" | "github" }) {
  const paths = {
    skills: <><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></>,
    certificates: <><rect x="4" y="4" width="16" height="12" rx="2" /><circle cx="12" cy="10" r="2.5" /><path d="m9 16-1 5 4-2 4 2-1-5" /></>,
    dsa: <><rect x="9" y="3" width="6" height="5" rx="1" /><rect x="2" y="16" width="6" height="5" rx="1" /><rect x="16" y="16" width="6" height="5" rx="1" /><path d="M12 8v4M5 16v-4h14v4" /></>,
    blog: <><path d="M5 3h11l3 3v15H5zM15 3v5h4M8 12h8M8 16h6" /></>,
    github: <><circle cx="6" cy="5" r="2" /><circle cx="6" cy="19" r="2" /><circle cx="18" cy="6" r="2" /><path d="M6 7v10M18 8c0 5-12 3-12 9" /></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[kind]}</svg>;
}

const highlights = [
  { kind: "skills", title: "Technical skills", detail: `${skills.length} skills`, description: "Programming, web development and version control.", href: "/skills", tone: "blue" },
  { kind: "certificates", title: "Certificates", detail: `${certificates.length} certificates`, description: "Coursework and learning milestones from SoloLearn.", href: "/certificates", tone: "violet" },
  { kind: "dsa", title: "DSA practice", detail: "Code practice", description: "Explore my data structures and algorithms practice.", href: "/dsa", tone: "teal" },
  { kind: "blog", title: "Blog", detail: `${posts.length} articles`, description: "Notes on programming and building this portfolio.", href: "/blog", tone: "amber" },
  { kind: "github", title: "GitHub", detail: "Code portfolio", description: "Visit my GitHub profile and featured repository.", href: "/github", tone: "blue" },
] as const;

export function HomeHighlights() {
  return <section id="explore" className="border-t border-line bg-bg-alt py-16 sm:py-24">
    <Container>
      <div className="mb-8 max-w-2xl">
        <p className="text-sm font-semibold text-link">Portfolio overview</p>
        <h2 className="text-title mt-2">Explore my work</h2>
        <p className="mt-3 text-muted">A quick look at what I’m learning, building and writing about.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-6">
        {highlights.map((item, index) => <Link key={item.kind} href={item.href}
          className={`highlight-card highlight-${item.tone} group relative overflow-hidden rounded-3xl border border-line bg-surface p-6 sm:p-7 ${index < 2 ? "md:col-span-3" : "md:col-span-2"}`}>
          <div className="highlight-decoration" aria-hidden="true" />
          <div className="relative">
            <div className="flex items-center justify-between gap-3">
              <span className="highlight-icon grid size-12 place-items-center rounded-2xl"><HighlightIcon kind={item.kind} /></span>
              <span className="text-lg text-muted transition-transform group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true">↗</span>
            </div>
            <p className="mt-6 text-xs font-semibold tracking-wide text-link">{item.detail}</p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-2 max-w-sm text-sm leading-6 text-muted">{item.description}</p>
            {item.kind === "skills" && <div className="mt-4 flex flex-wrap gap-2" aria-hidden="true">
              {skills.slice(0, 5).map((skill) => <span key={skill.name} className="rounded-full border border-line bg-bg px-3 py-1 text-xs font-medium">{skill.name}</span>)}
            </div>}
          </div>
        </Link>)}
      </div>
    </Container>
  </section>;
}
