// The gateway's docs/README.md lists every page in reading order, and the
// dashboard builds its docs menu from that table. Run scripts/sync-docs.mjs to
// refresh ./content from the gateway repo.
const files = import.meta.glob<string>("./content/**/*.md", { query: "?raw", import: "default", eager: true });

export type DocKind = "Tutorial" | "Explanation" | "How-to" | "Reference";
export type DocGroup = "Start" | "How-to" | "Reference";

export type DocPage = {
  slug: string;
  number: number;
  title: string;
  kind: DocKind;
  group: DocGroup;
  purpose: string;
  markdown: string;
};

export type Heading = { id: string; text: string; depth: 2 | 3 };

const groupOf: Record<DocKind, DocGroup> = {
  Tutorial: "Start",
  Explanation: "Start",
  "How-to": "How-to",
  Reference: "Reference",
};

export const groups: DocGroup[] = ["Start", "How-to", "Reference"];

function read(slug: string): string {
  const text = files[`./content/${slug}.md`];
  if (text === undefined) throw new Error(`docs/README.md lists ${slug}.md, which is not in src/features/docs/content`);
  // A Windows checkout with core.autocrlf has CRLF files. A copied shell
  // command must not carry the CR, or its trailing backslashes stop joining lines.
  return text.replace(/\r\n?/g, "\n");
}

const readme = read("README");

const row = /^\|\s*\d+\s*\|\s*\[(.+?)\]\((.+?)\.md\)\s*\|\s*(Tutorial|Explanation|How-to|Reference)\s*\|\s*(.+?)\s*\|\s*$/;

export const pages: DocPage[] = readme
  .split("\n")
  .flatMap((line) => {
    const m = row.exec(line);
    if (!m) return [];
    const [, title, slug, kind, purpose] = m as unknown as [string, string, string, DocKind, string];
    return [{ slug, title: plain(title), kind, group: groupOf[kind], purpose, markdown: read(slug) }];
  })
  .sort((a, b) => groups.indexOf(a.group) - groups.indexOf(b.group))
  .map((page, i) => ({ ...page, number: i + 1 }));

const bySlug = new Map(pages.map((p) => [p.slug, p]));

export function findPage(slug: string): DocPage | undefined {
  return bySlug.get(slug.replace(/\/+$/, ""));
}

/** The README's opening paragraph, and its Conventions section, for the docs home. */
export const intro = readme.split("\n\n")[1]?.trim() ?? "";
export const conventions = readme.split(/^## Conventions\s*$/m)[1]?.trim() ?? "";

/** Strips inline Markdown so a heading's source text matches its rendered text. */
export function plain(markdown: string): string {
  return markdown
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[`*_]/g, "")
    .trim();
}

/** GitHub's heading ids, so `page.md#some-heading` links in the docs keep working. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s/g, "-");
}

/** The `##` and `###` headings of a page, skipping fenced code. */
export function headingsOf(markdown: string): Heading[] {
  const out: Heading[] = [];
  let fenced = false;
  for (const line of markdown.split("\n")) {
    if (line.startsWith("```")) fenced = !fenced;
    const m = !fenced && /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (m) {
      const text = plain(m[2]!);
      out.push({ id: slugify(text), text, depth: m[1]!.length as 2 | 3 });
    }
  }
  return out;
}

/** The page's own `#` heading. */
export function titleOf(page: DocPage): string {
  const m = /^#\s+(.+)$/m.exec(page.markdown);
  return m ? plain(m[1]!) : page.title;
}

/**
 * Turns a link written between Markdown files (`../reference/headers.md#x`)
 * into a dashboard path (`/docs/reference/headers#x`). Other links come back
 * unchanged.
 */
export function resolveHref(fromSlug: string, href: string): string {
  if (/^[a-z]+:|^\/\/|^#/i.test(href)) return href;
  const [path = "", hash] = href.split("#");
  if (!path.endsWith(".md")) return href;
  const parts = fromSlug.split("/").slice(0, -1);
  for (const seg of path.slice(0, -3).split("/")) {
    if (seg === "..") parts.pop();
    else if (seg !== ".") parts.push(seg);
  }
  return `/docs/${parts.join("/")}${hash ? `#${hash}` : ""}`;
}
