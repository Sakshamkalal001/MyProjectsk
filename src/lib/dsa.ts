export const languages = [
  { name: "C", extensions: ["c"] },
  { name: "C++", extensions: ["cpp", "cc", "cxx"] },
  { name: "Python", extensions: ["py"] },
  { name: "Java", extensions: ["java"] },
  { name: "JavaScript", extensions: ["js", "mjs"] },
  { name: "TypeScript", extensions: ["ts"] },
  { name: "C#", extensions: ["cs"] },
  { name: "Go", extensions: ["go"] },
  { name: "Rust", extensions: ["rs"] },
  { name: "Kotlin", extensions: ["kt"] },
] as const;

type TreeItem = { path: string; type: string };
export type LanguageGroup = { name: string; files: string[] };

/** Counts source files, with one file representing one solution. */
export function groupSolutions(tree: TreeItem[]): LanguageGroup[] {
  const groups: LanguageGroup[] = languages.map(({ name }) => ({ name, files: [] }));
  for (const item of tree) {
    if (item.type !== "blob" || typeof item.path !== "string") continue;
    const parts = item.path.toLowerCase().split("/");
    if (parts.slice(0, -1).some((part) => [".github", "node_modules", "vendor", "dist", "build", "tests", "test"].includes(part))) continue;
    const filename = parts.at(-1) ?? "";
    if (/(^|[._-])(test|spec)([._-]|$)/.test(filename) || !filename.includes(".")) continue;
    const extension = filename.split(".").at(-1);
    const index = languages.findIndex((language) => language.extensions.some((ext) => ext === extension));
    if (index >= 0) groups[index].files.push(item.path);
  }
  return groups.map((group) => ({ ...group, files: group.files.sort((a, b) => a.localeCompare(b)) }));
}

type Repository = { default_branch: string };
type Tree = { tree: TreeItem[]; truncated: boolean };

export async function getDsaProgress(repository: string): Promise<
  | { state: "ready"; branch: string; groups: LanguageGroup[]; total: number }
  | { state: "empty" }
  | { state: "unavailable" }
> {
  try {
    const base = `https://api.github.com/repos/${repository}`;
    const options = { headers: { Accept: "application/vnd.github+json" }, next: { revalidate: 3600 } };
    const repoResponse = await fetch(base, options);
    if (!repoResponse.ok) return { state: "unavailable" };
    const repo = await repoResponse.json() as Repository;
    if (!repo.default_branch) return { state: "unavailable" };
    const response = await fetch(`${base}/git/trees/${encodeURIComponent(repo.default_branch)}?recursive=1`, options);
    if (response.status === 409) return { state: "empty" };
    if (!response.ok) return { state: "unavailable" };
    const tree = await response.json() as Tree;
    if (tree.truncated || !Array.isArray(tree.tree)) return { state: "unavailable" };
    const groups = groupSolutions(tree.tree);
    return { state: "ready", branch: repo.default_branch, groups, total: groups.reduce((sum, group) => sum + group.files.length, 0) };
  } catch {
    return { state: "unavailable" };
  }
}
