import type { Metadata } from "next";
import { Reveal } from "@/components/motion";
import { Badge, ButtonLink, Card, EmptyState, Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false },
};

const swatches = [
  { name: "Black", hex: "#000000" },
  { name: "Graphite", hex: "#1D1D1F" },
  { name: "Mist", hex: "#F5F5F7" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Accent", hex: "#0071E3" },
];

export default function DesignSystemPage() {
  return (
    <>
      <Section>
        <SectionHeading as="h1" eyebrow="Step 1" title="Design system" description="The building blocks every page will use." />

        <h2 className="mb-5 text-2xl font-semibold tracking-tight">Colour</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {swatches.map((swatch) => (
            <li key={swatch.hex}>
              <div className="h-24 rounded-2xl border border-line shadow-soft" style={{ background: swatch.hex }} />
              <p className="mt-2 text-sm font-medium">{swatch.name}</p>
              <p className="text-sm text-muted">{swatch.hex}</p>
            </li>
          ))}
        </ul>

        <h2 className="mb-5 mt-16 text-2xl font-semibold tracking-tight">Typography</h2>
        <div className="space-y-4">
          <p className="text-display">Display</p>
          <p className="text-title">Section title</p>
          <p className="text-lead text-muted">Lead text introduces a section with room to breathe.</p>
          <p>Body text is used for everything else.</p>
        </div>

        <h2 className="mb-5 mt-16 text-2xl font-semibold tracking-tight">Buttons and badges</h2>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/design-system">Primary</ButtonLink>
          <ButtonLink href="/design-system" variant="secondary">
            Secondary
          </ButtonLink>
          <ButtonLink href="/design-system" variant="text">
            Text link ›
          </ButtonLink>
          <Badge>Badge</Badge>
        </div>
      </Section>

      <Section alt>
        <SectionHeading title="Cards and motion" description="Scroll to see them fade in. Hover to lift." />
        <div className="grid gap-5 md:grid-cols-3">
          {["Rounded corners", "Soft shadows", "Hover lift"].map((title, index) => (
            <Reveal key={title} delay={index * 0.1}>
              <Card interactive>
                <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-muted">Sample card for checking the style. It is not portfolio content.</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <EmptyState title="Empty state" description="Sections without real content show this instead of made-up entries." />
      </Section>
    </>
  );
}
