import { useEffect, useRef, useState } from "react";
import { Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { clsx } from "clsx";
import { Search } from "lucide-react";
import { meQuery } from "@/api/queries";
import { groups, pages, type DocPage } from "./manifest";

const primaryLink =
  "inline-flex h-9 items-center rounded-control bg-relay px-3.5 text-sm font-medium text-on-relay transition-[filter,transform] hover:brightness-110 active:scale-[0.97]";

export function DocsLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const current = pathname.replace(/^\/docs\/?/, "").replace(/\/+$/, "");

  return (
    <div className="min-h-dvh">
      <DocsHeader />
      <div className="mx-auto max-w-360 md:grid md:grid-cols-[256px_minmax(0,1fr)]">
        <aside className="hidden md:block sticky top-[60px] h-[calc(100dvh-60px)] overflow-y-auto border-r border-line px-4 py-6">
          <PageNav current={current} />
        </aside>
        <div className="min-w-0 px-5 py-6 md:px-10 md:py-10">
          <details className="md:hidden mb-6 rounded-panel border border-line bg-surface">
            <summary className="cursor-pointer px-4 py-3 text-sm font-medium">All pages</summary>
            <div className="border-t border-line px-3 py-4">
              <PageNav current={current} />
            </div>
          </details>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

function DocsHeader() {
  const { data: me } = useQuery({ ...meQuery, retry: false });
  return (
    <header className="sticky top-0 z-10 h-[60px] border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-full max-w-360 items-center justify-between px-5 md:px-4">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2.5 font-semibold">
            <img src="/favicon.svg" alt="" className="size-6" />
            LLM Gateway
          </Link>
          <span aria-hidden className="h-4 w-px bg-line" />
          <Link to="/docs" className="text-sm font-medium text-muted hover:text-ink">
            Docs
          </Link>
        </div>
        <nav aria-label="Account" className="flex items-center gap-2">
          {me ? (
            <Link to="/overview" className={primaryLink}>
              Open dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" search={{ next: undefined }} className="px-3 text-sm font-medium text-muted hover:text-ink">
                Sign in
              </Link>
              <Link to="/signup" className={primaryLink}>
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

function matches(page: DocPage, query: string) {
  const q = query.trim().toLowerCase();
  return !q || page.title.toLowerCase().includes(q) || page.purpose.toLowerCase().includes(q);
}

/** The reading order, drawn as stops on one line, like a route's fallback chain. */
function PageNav({ current }: { current: string }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const shown = pages.filter((p) => matches(p, query));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && e.target.closest("input, textarea, select, [contenteditable]");
      if (e.key === "/" && !typing && input.current?.offsetParent) {
        e.preventDefault();
        input.current.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <nav aria-label="Documentation">
      <label className="relative mb-6 block">
        <span className="sr-only">Filter pages</span>
        <Search size={14} aria-hidden className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted" />
        <input
          ref={input}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && shown[0]) {
              void navigate({ to: "/docs/$", params: { _splat: shown[0].slug } });
              setQuery("");
            }
            if (e.key === "Escape") setQuery("");
          }}
          placeholder="Filter pages"
          className="h-8 w-full rounded-control border border-line bg-surface pl-8 pr-8 text-sm placeholder:text-muted focus:border-relay focus:outline-none"
        />
        <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-line px-1.5 font-mono text-[11px] text-muted">
          /
        </kbd>
      </label>

      {shown.length === 0 && <p className="px-2 text-sm text-muted">No page matches “{query}”.</p>}

      <div className="relative">
        {shown.length > 1 && <span aria-hidden className="absolute left-[11px] top-3 bottom-3 w-px bg-line" />}
        {groups.map((group) => {
          const inGroup = shown.filter((p) => p.group === group);
          if (inGroup.length === 0) return null;
          return (
            <section key={group} className="mb-5 last:mb-0">
              <h2 className="relative mb-1.5 pl-9 text-xs font-medium text-muted">{group}</h2>
              <ol className="flex flex-col gap-0.5">
                {inGroup.map((page) => (
                  <NavStop key={page.slug} page={page} active={page.slug === current} />
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </nav>
  );
}

function NavStop({ page, active }: { page: DocPage; active: boolean }) {
  return (
    <li>
      <Link
        to="/docs/$" params={{ _splat: page.slug }}
        title={page.purpose}
        aria-current={active ? "page" : undefined}
        className={clsx(
          "group relative flex items-start gap-3 rounded-control py-1.5 pr-2 text-sm transition-colors",
          active ? "font-medium text-ink" : "text-muted hover:text-ink",
        )}
      >
        <span
          className={clsx(
            "relative grid size-[23px] shrink-0 place-items-center rounded-full border font-mono text-[11px] tabular-nums transition-colors",
            active
              ? "border-relay bg-relay text-on-relay"
              : "border-line bg-paper group-hover:border-muted group-hover:text-ink",
          )}
        >
          {page.number}
        </span>
        <span className="pt-0.5 leading-snug">{page.title}</span>
      </Link>
    </li>
  );
}
