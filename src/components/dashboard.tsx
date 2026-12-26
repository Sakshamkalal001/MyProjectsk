"use client";

import Link from "next/link";
import { useState, useSyncExternalStore, type FormEvent } from "react";
import { site } from "@/config/site";
import { certificates, skills } from "@/config/portfolio-content";

const sections = [
  { key: "projects", label: "Projects", singular: "project", description: "Showcase your work and project links." },
  { key: "skills", label: "Skills", singular: "skill", description: "Organize your technologies and abilities." },
  { key: "journey", label: "Journey", singular: "milestone", description: "Record education and career milestones." },
  { key: "certificates", label: "Certificates", singular: "certificate", description: "Keep track of certifications and credentials." },
  { key: "gallery", label: "Gallery", singular: "photo", description: "Collect photos and their captions." },
  { key: "blog", label: "Blog", singular: "post", description: "Write and organize your articles." },
  { key: "resume", label: "Resume", singular: "resume", description: "Manage links to your resume files." },
] as const;

type SectionKey = (typeof sections)[number]["key"];
type Entry = { id: string; title: string; description: string; link: string; status: "Draft" | "Ready" };
type Profile = { name: string; role: string; email: string; education: string; institution: string; photo: string; githubUsername: string; linkedin: string; description: string };
type Data = { profile: Profile; entries: Record<SectionKey, Entry[]> };
type View = "overview" | "profile" | SectionKey;

const initial: Data = {
  profile: { name: site.name, role: site.role, email: site.email, education: site.education.degree, institution: site.education.institution, photo: site.photo, githubUsername: site.githubUsername, linkedin: site.linkedin, description: site.description },
  entries: {
    projects: [],
    skills: skills.map((skill, index) => ({ id: `skill-${index}`, title: skill.name, description: skill.description, link: "", status: "Ready" })),
    journey: [],
    certificates: certificates.map((certificate, index) => ({ id: `certificate-${index}`, title: certificate.title, description: certificate.issuer, link: certificate.image, status: "Ready" })),
    gallery: [], blog: [], resume: [],
  },
};
const storageKey = "portfolio-dashboard-v1";
const initialSnapshot = JSON.stringify(initial);
const listeners = new Set<() => void>();
function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => { listeners.delete(listener); window.removeEventListener("storage", listener); };
}
function snapshot() {
  try { return localStorage.getItem(storageKey) ?? initialSnapshot; } catch { return initialSnapshot; }
}
function saveData(data: Data) {
  localStorage.setItem(storageKey, JSON.stringify(data));
  listeners.forEach((listener) => listener());
}
function parseData(raw: string): Data {
  try {
    const value = JSON.parse(raw) as Data;
    if (!value.profile || !value.entries || sections.some(({ key }) => !Array.isArray(value.entries[key]))) return initial;
    return value;
  } catch { return initial; }
}

const fieldClass = "mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm outline-none focus:border-accent";
const primaryClass = "rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover";
const secondaryClass = "rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold hover:bg-bg-alt";
const panelClass = "rounded-2xl border border-line bg-surface p-5 sm:p-6";

function Field({ label, value, onChange, multiline = false, type = "text" }: {
  label: string; value: string; onChange: (value: string) => void; multiline?: boolean; type?: string;
}) {
  return <label className="block text-sm font-medium">{label}
    {multiline
      ? <textarea className={fieldClass} rows={5} value={value} onChange={(event) => onChange(event.target.value)} />
      : <input className={fieldClass} type={type} value={value} onChange={(event) => onChange(event.target.value)} />}
  </label>;
}

function ProfileEditor({ profile, onSave }: { profile: Profile; onSave: (profile: Profile) => void }) {
  const [draft, setDraft] = useState(profile);
  const fields: { key: keyof Profile; label: string; type?: string; multiline?: boolean }[] = [
    { key: "name", label: "Full name" }, { key: "role", label: "Role" },
    { key: "email", label: "Email", type: "email" }, { key: "photo", label: "Profile photo path or URL" },
    { key: "education", label: "Degree" }, { key: "institution", label: "Institution" },
    { key: "githubUsername", label: "GitHub username" }, { key: "linkedin", label: "LinkedIn URL" },
    { key: "description", label: "About you", multiline: true },
  ];
  return <form className={panelClass} onSubmit={(event) => { event.preventDefault(); onSave(draft); }}>
    <div className="grid gap-5 md:grid-cols-2">
      {fields.map(({ key, label, type, multiline }) => <div key={key} className={multiline ? "md:col-span-2" : ""}>
        <Field label={label} type={type} multiline={multiline} value={draft[key]} onChange={(value) => setDraft({ ...draft, [key]: value })} />
      </div>)}
    </div>
    <button className={primaryClass + " mt-6"} type="submit">Save profile</button>
  </form>;
}

function EntryEditor({ entry, onSave, onCancel }: { entry?: Entry; onSave: (entry: Entry) => void; onCancel: () => void }) {
  const [draft, setDraft] = useState<Entry>(entry ?? { id: "", title: "", description: "", link: "", status: "Draft" });
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!draft.title.trim()) return;
    onSave({ ...draft, title: draft.title.trim(), id: draft.id || crypto.randomUUID() });
  }
  return <form className={panelClass + " space-y-5"} onSubmit={submit}>
    <Field label="Title" value={draft.title} onChange={(title) => setDraft({ ...draft, title })} />
    <Field label="Description" multiline value={draft.description} onChange={(description) => setDraft({ ...draft, description })} />
    <Field label="Link or file path" value={draft.link} onChange={(link) => setDraft({ ...draft, link })} />
    <label className="block text-sm font-medium">Status
      <select className={fieldClass} value={draft.status} onChange={(event) => setDraft({ ...draft, status: event.target.value as Entry["status"] })}>
        <option>Draft</option><option>Ready</option>
      </select>
    </label>
    <div className="flex gap-3"><button className={primaryClass} type="submit">Save entry</button>
      <button className={secondaryClass} type="button" onClick={onCancel}>Cancel</button></div>
  </form>;
}

export function Dashboard() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => initialSnapshot);
  const data = parseData(raw);
  const [view, setView] = useState<View>("overview");
  const [editing, setEditing] = useState<Entry | "new" | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const section = sections.find((item) => item.key === view);
  const total = sections.reduce((count, item) => count + data.entries[item.key].length, 0);
  const ready = sections.reduce((count, item) => count + data.entries[item.key].filter((entry) => entry.status === "Ready").length, 0);
  function navigate(next: View) { setView(next); setEditing(null); setDeleting(null); setNotice(""); }
  function commit(next: Data) {
    try { saveData(next); setNotice("Saved in this browser."); return true; }
    catch { setNotice("Unable to save. Browser storage may be full or disabled."); return false; }
  }
  function exportData() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = "portfolio-content.json"; anchor.click();
    URL.revokeObjectURL(url);
  }
  return <div className="min-h-dvh bg-bg-alt lg:flex">
    <aside className="border-b border-line bg-surface p-4 lg:sticky lg:top-0 lg:h-dvh lg:w-64 lg:shrink-0 lg:overflow-y-auto lg:border-r lg:border-b-0 lg:p-5">
      <div className="mb-6 flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-xl bg-accent font-bold text-white">{site.initials}</div>
        <div><p className="font-semibold">Portfolio Studio</p><p className="text-xs text-muted">Content dashboard</p></div>
      </div>
      <nav aria-label="Dashboard" className="flex flex-wrap gap-1 lg:flex-col">
        {[{ key: "overview" as const, label: "Overview" }, { key: "profile" as const, label: "Profile" }, ...sections].map((item) =>
          <button key={item.key} type="button" aria-current={view === item.key ? "page" : undefined} onClick={() => navigate(item.key)}
            className={`rounded-xl px-4 py-2.5 text-left text-sm font-medium ${view === item.key ? "bg-accent text-white" : "text-muted hover:bg-bg-alt hover:text-fg"}`}>
            {item.label}
          </button>)}
      </nav>
      <Link href="/" className={secondaryClass + " mt-6 inline-block"}>View website ↗</Link>
    </aside>
    <div className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div><p className="text-sm font-semibold text-link">Portfolio dashboard</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">{view === "overview" ? "Overview" : view === "profile" ? "Profile settings" : section?.label}</h1>
            <p className="mt-2 text-muted">{view === "overview" ? "Manage your portfolio content in one place." : view === "profile" ? "Edit your personal details." : section?.description}</p>
          </div>
          {view === "overview" && <button className={secondaryClass} onClick={exportData}>Export content</button>}
        </div>
        <p className="mb-6 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-muted">Changes are saved in this browser. Export your content to keep a copy. Public pages do not update automatically.</p>
        {notice && <p role="status" className="mb-5 text-sm font-medium text-link">{notice}</p>}
        {view === "overview" && <>
          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            {[["Content entries", total], ["Ready entries", ready], ["Content sections", sections.length]].map(([label, count]) =>
              <div className={panelClass} key={label}><p className="text-sm text-muted">{label}</p><p className="mt-2 text-3xl font-bold">{count}</p></div>)}
          </div>
          <h2 className="mb-4 text-xl font-semibold">Content library</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {sections.map((item) => <button key={item.key} className={panelClass + " text-left transition hover:border-accent"} onClick={() => navigate(item.key)}>
              <span className="block text-lg font-semibold">{item.label}</span>
              <span className="mt-2 block text-sm text-muted">{item.description}</span>
              <span className="mt-4 block text-sm font-medium text-link">{data.entries[item.key].length} entries →</span>
            </button>)}
          </div>
        </>}
        {view === "profile" && <ProfileEditor profile={data.profile} onSave={(profile) => { commit({ ...data, profile }); }} />}
        {section && <>
          {editing ? <EntryEditor key={editing === "new" ? "new" : editing.id} entry={editing === "new" ? undefined : editing}
            onCancel={() => setEditing(null)} onSave={(entry) => {
              const entries = data.entries[section.key];
              const updated = entries.some((item) => item.id === entry.id) ? entries.map((item) => item.id === entry.id ? entry : item) : [...entries, entry];
              if (commit({ ...data, entries: { ...data.entries, [section.key]: updated } })) setEditing(null);
            }} /> : <>
            <div className="mb-4 flex justify-end"><button className={primaryClass} onClick={() => setEditing("new")}>+ Add {section.singular}</button></div>
            {data.entries[section.key].length === 0 ? <div className={panelClass + " py-12 text-center"}>
              <h2 className="text-xl font-semibold">No entries yet</h2><p className="mt-2 text-muted">Add your first {section.singular} to get started.</p>
            </div> : <div className="space-y-3">{data.entries[section.key].map((entry) => <article key={entry.id} className={panelClass}>
              <div className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-0">
                <h2 className="break-words text-lg font-semibold">{entry.title}</h2>
                <span className="mt-2 inline-block rounded-full bg-bg-alt px-3 py-1 text-xs font-medium">{entry.status}</span>
                {entry.description && <p className="mt-3 whitespace-pre-wrap break-words text-sm text-muted">{entry.description}</p>}
              </div><div className="flex gap-2">
                <button className={secondaryClass} onClick={() => setEditing(entry)}>Edit</button>
                <button className={secondaryClass} onClick={() => setDeleting(entry.id)}>Delete</button>
              </div></div>
              {deleting === entry.id && <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4 text-sm">
                <span>Delete this entry?</span><button className={secondaryClass} onClick={() => setDeleting(null)}>Cancel</button>
                <button className={primaryClass} onClick={() => {
                  if (commit({ ...data, entries: { ...data.entries, [section.key]: data.entries[section.key].filter((item) => item.id !== entry.id) } })) setDeleting(null);
                }}>Confirm delete</button>
              </div>}
            </article>)}</div>}
          </>}
        </>}
      </div>
    </div>
  </div>;
}
