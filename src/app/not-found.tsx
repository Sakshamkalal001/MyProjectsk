import type { Metadata } from "next";
import { ButtonLink, Container } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Container className="flex min-h-[70dvh] flex-col items-center justify-center py-20 text-center">
      <p className="text-display text-muted">404</p>
      <h1 className="text-title mt-4">Page not found.</h1>
      <p className="text-lead mt-4 max-w-md text-muted">The page may have moved, or the address has a typo.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Go home</ButtonLink>
        <ButtonLink href="/projects" variant="secondary">
          See projects
        </ButtonLink>
      </div>
    </Container>
  );
}
