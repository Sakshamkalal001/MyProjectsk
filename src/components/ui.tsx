import Link from "next/link";
import type { ReactNode } from "react";

function cx(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Section({ children, alt, className }: { children: ReactNode; alt?: boolean; className?: string }) {
  return (
    <section className={cx("py-20 sm:py-28", alt && "bg-bg-alt", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow && <p className="mb-3 text-sm font-semibold text-link">{eyebrow}</p>}
      <Heading className="text-title">{title}</Heading>
      {description && <p className="text-lead mt-4 text-muted">{description}</p>}
    </div>
  );
}

const buttonStyles = {
  primary: "bg-accent text-white hover:bg-accent-hover",
  secondary: "border border-line bg-surface text-fg hover:bg-bg-alt",
  text: "text-link hover:underline",
};

/** A link styled as a button. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof buttonStyles;
}) {
  return (
    <Link
      href={href}
      className={cx(
        "inline-flex min-h-11 items-center justify-center rounded-full px-6 text-[15px] font-medium transition duration-200 active:scale-[0.97]",
        buttonStyles[variant],
      )}
    >
      {children}
    </Link>
  );
}

export function Card({ children, interactive, className }: { children: ReactNode; interactive?: boolean; className?: string }) {
  return (
    <div
      className={cx(
        "h-full rounded-3xl border border-line bg-surface p-7 shadow-soft",
        interactive && "transition duration-300 hover:-translate-y-1 hover:shadow-lift motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Badge({ children }: { children: ReactNode }) {
  return <span className="inline-block rounded-full border border-line bg-bg-alt px-3 py-1 text-xs font-medium">{children}</span>;
}

/** Shown wherever there is no real content yet. */
export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className="rounded-3xl border border-dashed border-muted/40 px-6 py-16 text-center">
      <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-muted">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
