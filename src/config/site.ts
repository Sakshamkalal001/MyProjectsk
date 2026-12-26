/**
 * Your personal details live here.
 * Leave a value as "" to hide it on the site; nothing is ever made up.
 * (From Step 3, most of this becomes editable in /admin.)
 */
export const site = {
  name: "Saksham Kalal",
  initials: "SK",
  role: "Software Development & Cyber Security",
  description:
    "Portfolio of Saksham Kalal, an Integrated BCA + MCA student at JG University focused on software development and cyber security.",
  education: {
    degree: "BCA + MCA (Integrated)",
    institution: "JG University",
  },
  /** Put your photo at public/profile.jpg, then set this to "/profile.jpg". */
  photo: "/profile.jpg",
  githubUsername: "Sakshamkalal001",
  email: "sakshamkalal001@gmail.com",
  linkedin: "",
};

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/github", label: "GitHub" },
  { href: "/gallery", label: "Gallery" },
  { href: "/journey", label: "Journey" },
  { href: "/certificates", label: "Certificates" },
  { href: "/blog", label: "Blog" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
] as const;

export function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : "http://localhost:3000";
}

export function socialLinks() {
  return [
    site.githubUsername && { label: "GitHub", href: `https://github.com/${site.githubUsername}` },
    site.linkedin && { label: "LinkedIn", href: site.linkedin },
    site.email && { label: "Email", href: `mailto:${site.email}` },
  ].filter((link): link is { label: string; href: string } => Boolean(link));
}
