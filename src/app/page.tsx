import Image from "next/image";
import { AnimatedHeadline, Reveal } from "@/components/motion";
import { ButtonLink, Container } from "@/components/ui";
import { site } from "@/config/site";

/** Step 1 hero. Highlights, featured projects and latest work arrive in Step 2. */
export default function HomePage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="flex flex-col items-center text-center">
        <Reveal>
          <div className="relative grid size-36 place-items-center overflow-hidden rounded-full bg-bg-alt shadow-lift sm:size-44">
            {site.photo ? (
              <Image src={site.photo} alt={`Portrait of ${site.name}`} fill sizes="176px" loading="eager" className="object-cover" />
            ) : (
              <span role="img" aria-label={`${site.name} (photo not added yet)`} className="text-5xl font-semibold tracking-tight text-muted">
                {site.initials}
              </span>
            )}
          </div>
        </Reveal>

        <p className="mt-10 text-lg font-semibold text-link">{site.name}</p>
        <AnimatedHeadline text="Building software. Learning to secure it." className="text-display mt-4 max-w-5xl" />

        <Reveal delay={0.35}>
          <p className="text-lead mx-auto mt-6 max-w-2xl text-muted">
            {site.education.degree} student at {site.education.institution}, working towards a career in software
            development and cyber security.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/projects">View projects</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Get in touch
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
