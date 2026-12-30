import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutPage, SkillsPage, CertificatesPage, GitHubPage, ContactPage } from "@/components/portfolio-pages";
import { ButtonLink, EmptyState, Section, SectionHeading } from "@/components/ui";
import { navLinks } from "@/config/site";

type Props = { params: Promise<{ section: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return navLinks.filter((link) => link.href !== "/blog" && link.href !== "/dsa").map((link) => ({ section: link.href.slice(1) }));
}

async function findLink(params: Props["params"]) {
  const { section } = await params;
  return navLinks.find((link) => link.href === `/${section}`);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const link = await findLink(params);
  const built = link && ["/about", "/skills", "/certificates", "/github", "/contact"].some((path) => path === link.href);
  return { title: link?.label, robots: { index: Boolean(built) } };
}

export default async function PlaceholderPage({ params }: Props) {
  const link = await findLink(params);
  if (!link) notFound();
  if (link.href === "/about") return <AboutPage />;
  if (link.href === "/skills") return <SkillsPage />;
  if (link.href === "/certificates") return <CertificatesPage />;
  if (link.href === "/github") return <GitHubPage />;
  if (link.href === "/contact") return <ContactPage />;

  return (
    <Section>
      <SectionHeading as="h1" title={link.label} />
      <EmptyState
        title="Coming in a later step"
        description="The design system is ready. This page has not been built yet."
        action={<ButtonLink href="/">Back home</ButtonLink>}
      />
    </Section>
  );
}
