import type { Metadata } from "next";
import { connection } from "next/server";
import { dsaRepository } from "@/config/dsa";
import { getDsaProgress, languages } from "@/lib/dsa";
import { Badge, Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "DSA practice",
  description: "Data structures and algorithms practice by programming language.",
};

export default async function DsaPage() {
  await connection();
  const progress = await getDsaProgress(dsaRepository);
  const repoUrl = `https://github.com/${dsaRepository}`;
  const groups = progress.state === "ready" ? progress.groups : languages.map(({ name }) => ({ name, files: [] as string[] }));
  return <Section>
    <SectionHeading as="h1" eyebrow="Coding practice" title="Data Structures & Algorithms" description="My DSA practice, organized by programming language." />
    <div className="mx-auto max-w-5xl">
      <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-900 p-8 text-white shadow-soft sm:p-10">
        <p className="text-sm font-medium text-blue-100">Total DSA solution files</p>
        <p className="mt-2 text-6xl font-bold tracking-tight" aria-label="Total solution files">
          {progress.state === "ready" ? progress.total : progress.state === "empty" ? "0" : "—"}
        </p>
        <p className="mt-3 text-sm text-blue-100">
          {progress.state === "unavailable" ? "GitHub data is temporarily unavailable." : progress.state === "empty" ? "The repository has no commits yet." : "Counted from source files in the repository."}
        </p>
        <a href={repoUrl} target="_blank" rel="noreferrer" className="mt-5 inline-block rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-blue-800 hover:bg-blue-50">View DSA repository ↗</a>
      </div>
      <h2 className="mt-12 text-2xl font-semibold tracking-tight">By language</h2>
      <p className="mt-2 text-sm text-muted">Each source file counts as one solution. Counts refresh periodically from the repository.</p>
      <div className="mt-5 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.filter((group) => group.name !== "C").map((group) => <article key={group.name} className="rounded-2xl border border-line bg-surface p-5 shadow-soft">
          <Badge>Language</Badge>
          <h3 className="mt-3 text-xl font-semibold">{group.name}</h3>
          <p className="mt-1 text-sm text-muted">
            {progress.state === "unavailable" ? "Count unavailable" : `${group.files.length} solution files`}
          </p>
          {progress.state === "ready" && group.files.length > 0 && <details className="mt-4">
            <summary className="cursor-pointer text-sm font-semibold text-link">View files</summary>
            <ul className="mt-3 space-y-2">
              {group.files.slice(0, 50).map((file) => <li key={file}>
                <a className="break-all text-sm text-muted hover:text-link hover:underline" href={`${repoUrl}/blob/${encodeURIComponent(progress.branch)}/${file.split("/").map(encodeURIComponent).join("/")}`} target="_blank" rel="noreferrer">{file} ↗</a>
              </li>)}
            </ul>
            {group.files.length > 50 && <p className="mt-3 text-xs text-muted">Showing the first 50 files. Visit the repository for the rest.</p>}
          </details>}
        </article>)}
      </div>
    </div>
  </Section>;
}
