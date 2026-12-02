import { describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { DocMarkdown } from "./DocMarkdown";
import { findPage, headingsOf, pages, resolveHref } from "./manifest";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ params, hash, children }: { params: { _splat: string }; hash?: string; children: ReactNode }) => (
    <a href={`/docs/${params._splat}${hash ? `#${hash}` : ""}`}>{children}</a>
  ),
}));

function linksIn(markdown: string): string[] {
  return [...markdown.replace(/```[\s\S]*?```/g, "").matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]!);
}

describe("docs", () => {
  it("lists every README page once, grouped Start, How-to, Reference, numbered in that order", () => {
    expect(pages.map((p) => `${p.number} ${p.group} ${p.slug}`)).toEqual([
      "1 Start getting-started",
      "2 Start concepts",
      "3 How-to guides/sdks-and-tools",
      "4 How-to guides/routes-and-failover",
      "5 How-to guides/caching",
      "6 How-to guides/budgets",
      "7 How-to guides/prompt-logs",
      "8 How-to guides/custom-endpoints",
      "9 How-to self-hosting",
      "10 Reference reference/data-plane-api",
      "11 Reference reference/control-plane-api",
      "12 Reference reference/headers",
      "13 Reference reference/errors",
      "14 Reference reference/limits",
      "15 Reference sources",
    ]);
  });

  it("serves page text with plain newlines, so copied commands paste cleanly", () => {
    expect(pages.filter((p) => p.markdown.includes("\r")).map((p) => p.slug)).toEqual([]);
  });

  it("resolves links between Markdown files to dashboard paths", () => {
    expect(resolveHref("guides/caching", "../reference/headers.md#x-cache")).toBe("/docs/reference/headers#x-cache");
    expect(resolveHref("reference/errors", "limits.md")).toBe("/docs/reference/limits");
    expect(resolveHref("getting-started", "guides/budgets.md")).toBe("/docs/guides/budgets");
    expect(resolveHref("getting-started", "https://example.com/a.md")).toBe("https://example.com/a.md");
    expect(resolveHref("getting-started", "#step-1")).toBe("#step-1");
  });

  it("has no link to a missing page or heading", () => {
    const broken = pages.flatMap((page) =>
      linksIn(page.markdown)
        .map((href) => resolveHref(page.slug, href))
        .filter((to) => to.startsWith("/docs/"))
        .filter((to) => {
          const [path, hash] = to.slice("/docs/".length).split("#");
          const target = findPage(path!);
          return !target || (hash !== undefined && !headingsOf(target.markdown).some((h) => h.id === hash));
        })
        .map((to) => `${page.slug} -> ${to}`),
    );
    expect(broken).toEqual([]);
  });

  it("gives each rendered heading the id its On this page link points to", () => {
    for (const page of pages) {
      const html = renderToStaticMarkup(<DocMarkdown slug={page.slug} markdown={page.markdown} />);
      const rendered = [...html.matchAll(/<h[23] id="([^"]*)"/g)].map((m) => m[1]);
      expect(rendered, page.slug).toEqual(headingsOf(page.markdown).map((h) => h.id));
    }
  });
});
