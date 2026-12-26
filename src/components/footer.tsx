import Link from "next/link";
import { navLinks, site, socialLinks } from "@/config/site";

export function Footer() {
  const socials = socialLinks();

  return (
    <footer className="border-t border-line bg-bg-alt">
      <div className="mx-auto max-w-6xl px-5 py-12 text-sm sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div>
            <p className="font-semibold">{site.name}</p>
            <p className="mt-1 text-muted">
              {site.education.degree}, {site.education.institution}
            </p>
            {socials.length > 0 && (
              <ul className="mt-4 flex gap-5">
                {socials.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-link hover:underline" rel="noopener noreferrer">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-2 sm:grid-cols-5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted hover:text-fg">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-line pt-6 text-muted">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <Link href="/admin" className="hover:text-fg">Portfolio dashboard</Link>
        </div>
      </div>
    </footer>
  );
}
