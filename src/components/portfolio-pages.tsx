import Image from "next/image";
import { certificates, featuredRepository, skills } from "@/config/portfolio-content";
import { site } from "@/config/site";
import { Badge, ButtonLink, Card, Section, SectionHeading } from "./ui";

export function AboutPage() {
  return <Section>
    <SectionHeading as="h1" eyebrow="Get to know me" title="About me" description="A little about my background, interests and learning journey." />
    <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[0.8fr_1.4fr]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-bg-alt shadow-soft">
        <Image src={site.photo} alt={`Portrait of ${site.name}`} fill sizes="(min-width: 768px) 360px, 90vw" className="object-cover" />
      </div>
      <div>
        <Badge>Integrated BCA + MCA student</Badge>
        <h2 className="mt-4 text-3xl font-bold tracking-tight">Hi, I’m {site.name}.</h2>
        <p className="mt-4 leading-7 text-muted">I’m an Integrated BCA + MCA student at {site.education.institution} with a growing passion for software development and the web. I enjoy turning ideas into practical, well-designed digital experiences.</p>
        <p className="mt-4 leading-7 text-muted">My learning spans C, C++, HTML, CSS and JavaScript. I’m building my foundation through coursework, hands-on practice and online learning, with a focus on writing clear code and improving every project.</p>
        <div className="mt-6 flex flex-wrap gap-3"><ButtonLink href="/skills">Explore my skills</ButtonLink><ButtonLink href="/contact" variant="secondary">Get in touch</ButtonLink></div>
      </div>
    </div>
    <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2">
      <Card><p className="text-sm font-semibold text-link">Education</p><h2 className="mt-2 text-xl font-semibold">{site.education.degree}</h2><p className="mt-1 text-muted">{site.education.institution}</p></Card>
      <Card><p className="text-sm font-semibold text-link">What motivates me</p><h2 className="mt-2 text-xl font-semibold">Continuous learning</h2><p className="mt-1 text-muted">Exploring programming concepts and building responsive web interfaces.</p></Card>
    </div>
  </Section>;
}

export function SkillsPage() {
  return <Section>
    <SectionHeading as="h1" eyebrow="Technical toolkit" title="Skills" description="The programming languages and web technologies I’m learning and using." />
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((skill) => <Card key={skill.name} interactive>
        <Badge>{skill.category}</Badge>
        <h2 className="mt-5 text-2xl font-semibold tracking-tight">{skill.name}</h2>
        <p className="mt-2 leading-6 text-muted">{skill.description}</p>
      </Card>)}
    </div>
  </Section>;
}

export function CertificatesPage() {
  return <Section>
    <SectionHeading as="h1" eyebrow="Learning milestones" title="Certificates" description="Course certificates from my web development learning journey with SoloLearn." />
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {certificates.map((certificate) => <article key={certificate.title} className="overflow-hidden rounded-3xl border border-line bg-surface shadow-soft">
        <a href={certificate.image} target="_blank" rel="noreferrer" className="block">
          <div className="relative aspect-[4/3] bg-bg-alt">
            <Image src={certificate.image} alt={`${certificate.title} certificate from ${certificate.issuer}`} fill sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 90vw" className="object-contain" />
          </div>
        </a>
        <div className="p-6"><Badge>{certificate.issuer}</Badge>
          <h2 className="mt-4 text-xl font-semibold tracking-tight">{certificate.title}</h2>
          <a href={certificate.image} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-link hover:underline">View certificate ↗</a>
        </div>
      </article>)}
    </div>
  </Section>;
}

export function GitHubPage() {
  return <Section>
    <SectionHeading as="h1" eyebrow="Code portfolio" title="GitHub" description="Explore my GitHub profile and featured repository." />
    <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
      <Card>
        <Badge>GitHub profile</Badge>
        <h2 className="mt-4 text-2xl font-semibold">{site.githubUsername}</h2>
        <a className="mt-4 inline-block font-semibold text-link hover:underline" href={`https://github.com/${site.githubUsername}`} target="_blank" rel="noreferrer">View profile ↗</a>
      </Card>
      <Card>
        <Badge>Featured repository</Badge>
        <h2 className="mt-4 text-2xl font-semibold">{featuredRepository.name}</h2>
        <a className="mt-4 inline-block font-semibold text-link hover:underline" href={featuredRepository.url} target="_blank" rel="noreferrer">View repository ↗</a>
      </Card>
    </div>
  </Section>;
}

export function ContactPage() {
  return <Section>
    <SectionHeading as="h1" eyebrow="Get in touch" title="Contact" description="Have a project, opportunity or question? I’d love to hear from you." />
    <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
      {site.email && <Card>
        <Badge>Email</Badge>
        <h2 className="mt-4 text-2xl font-semibold">Send me an email</h2>
        <p className="mt-2 break-words text-muted">{site.email}</p>
        <div className="mt-5"><ButtonLink href={`mailto:${site.email}`}>Email me</ButtonLink></div>
      </Card>}
      {site.githubUsername && <Card>
        <Badge>GitHub</Badge>
        <h2 className="mt-4 text-2xl font-semibold">Explore my work</h2>
        <p className="mt-2 text-muted">Find my repositories and coding projects on GitHub.</p>
        <a className="mt-5 inline-block font-semibold text-link hover:underline" href={`https://github.com/${site.githubUsername}`} target="_blank" rel="noreferrer">View GitHub profile ↗</a>
      </Card>}
    </div>
  </Section>;
}
