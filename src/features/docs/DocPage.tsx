import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useRouterState } from "@tanstack/react-router";
import { clsx } from "clsx";
import { DocMarkdown } from "./DocMarkdown";
import { conventions, findPage, groups, headingsOf, intro, pages, titleOf, type DocPage, type Heading } from "./manifest";

const primaryLink =
  "inline-flex h-10 items-center rounded-control bg-relay px-4 text-sm font-medium text-on-relay transition-[filter,transform] hover:brightness-110 active:scale-[0.97]";

export function DocsHome() {
  useTitle("Documentation");
  const first = pages[0]!;
  return (
    <article className="max-w-180">
      <h1 className="text-xl">Documentation</h1>
      <p className="mt-3 max-w-[64ch] text-base text-muted">{intro}</p>
      <div className="mt-6">
        <Link to="/docs/$" params={{ _splat: first.slug }} className={primaryLink}>
          Start with {first.title.toLowerCase()}
        </Link>
      </div>

      {groups.map((group) => (
        <section key={group} className="mt-12">
          <h2 className="text-lg">{group}</h2>
          <ol className="mt-3 divide-y divide-line border-y border-line">
            {pages
              .filter((p) => p.group === group)
              .map((page) => (
                <li key={page.slug}>
                  <Link
                    to="/docs/$" params={{ _splat: page.slug }}
                    className="group grid grid-cols-[32px_1fr] gap-x-3 py-3.5 sm:grid-cols-[32px_minmax(0,16rem)_1fr] sm:gap-x-6"
                  >
                    <span className="pt-px font-mono text-xs tabular-nums text-muted">{page.number}</span>
                    <span className="font-medium group-hover:text-relay">{page.title}</span>
                    <span className="col-start-2 text-muted sm:col-start-auto">{page.purpose}</span>
                  </Link>
                </li>
              ))}
          </ol>
        </section>
      ))}

      <section className="mt-12">
        <h2 className="text-lg">Conventions</h2>
        <div className="mt-3">
          <DocMarkdown slug="README" markdown={conventions} />
        </div>
      </section>
    </article>
  );
}

export function DocView() {
  const { _splat = "" } = useParams({ strict: false });
  const page = findPage(_splat);
  useTitle(page ? titleOf(page) : "Page not found");

  if (!page) {
    return (
      <div className="max-w-180">
        <h1 className="text-xl">No page at this address</h1>
        <p className="mt-3 text-muted">
          The docs may have moved. Pick a page from the list, or{" "}
          <Link to="/docs" className="text-relay underline underline-offset-2">
            open the docs home
          </Link>
          .
        </p>
      </div>
    );
  }
  return <Page key={page.slug} page={page} />;
}

function Page({ page }: { page: DocPage }) {
  const headings = useMemo(() => headingsOf(page.markdown), [page.markdown]);
  const prev = pages[page.number - 2];
  const next = pages[page.number];
  useScrollToHash();

  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,720px)_200px] xl:justify-between xl:gap-12">
      <article className="min-w-0 max-w-180">
        <p className="mb-3 flex items-center gap-2 text-xs text-muted">
          <Link to="/docs" className="hover:text-ink">
            Docs
          </Link>
          <span aria-hidden>/</span>
          <span>{page.group}</span>
          <span aria-hidden>/</span>
          <span>
            Page {page.number} of {pages.length}
          </span>
        </p>
        <DocMarkdown slug={page.slug} markdown={page.markdown} />
        <nav aria-label="Previous and next page" className="mt-16 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
          {prev ? <Pager page={prev} label="Previous" /> : <span />}
          {next && <Pager page={next} label="Next" align="end" />}
        </nav>
      </article>
      {headings.length > 1 && <OnThisPage headings={headings} />}
    </div>
  );
}

function Pager({ page, label, align }: { page: DocPage; label: string; align?: "end" }) {
  return (
    <Link
      to="/docs/$" params={{ _splat: page.slug }}
      className={clsx(
        "flex flex-col gap-1 rounded-panel border border-line bg-surface px-4 py-3 transition-[border-color,transform] hover:border-muted active:scale-[0.99]",
        align === "end" && "sm:items-end sm:text-right",
      )}
    >
      <span className="text-xs text-muted">{label}</span>
      <span className="font-medium">{page.title}</span>
    </Link>
  );
}

function OnThisPage({ headings }: { headings: Heading[] }) {
  const active = useActiveHeading(headings);
  return (
    <aside className="hidden xl:block">
      <nav aria-label="On this page" className="sticky top-[100px] max-h-[calc(100dvh-140px)] overflow-y-auto">
        <h2 className="mb-3 text-xs font-medium text-muted">On this page</h2>
        <ul className="border-l border-line">
          {headings.map((h) => (
            <li key={h.id}>
              <a
                href={`#${h.id}`}
                aria-current={h.id === active ? "location" : undefined}
                className={clsx(
                  "-ml-px block border-l py-1 text-xs leading-snug transition-colors",
                  h.depth === 3 ? "pl-6" : "pl-3",
                  h.id === active ? "border-relay text-ink" : "border-transparent text-muted hover:text-ink",
                )}
              >
                {h.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

/** The last heading scrolled above the reading line, or the first heading near the top of the page. */
function useActiveHeading(headings: Heading[]) {
  const [active, setActive] = useState(headings[0]?.id);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let id = headings[0]?.id;
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top < 120) id = h.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) id = headings.at(-1)?.id;
      setActive(id);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [headings]);
  return active;
}

function useScrollToHash() {
  const hash = useRouterState({ select: (s) => s.location.hash });
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash))?.scrollIntoView();
  }, [hash]);
}

function useTitle(title: string) {
  useEffect(() => {
    const before = document.title;
    document.title = `${title} | LLM Gateway docs`;
    return () => {
      document.title = before;
    };
  }, [title]);
}
