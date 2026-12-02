import { Children, isValidElement, type ReactElement, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { CopyButton } from "@/ui/primitives";
import { resolveHref, slugify } from "./manifest";

function textOf(node: ReactNode): string {
  return Children.toArray(node)
    .map((child) =>
      typeof child === "string" || typeof child === "number"
        ? String(child)
        : isValidElement<{ children?: ReactNode }>(child)
          ? textOf(child.props.children)
          : "",
    )
    .join("");
}

function Heading({ level, children }: { level: 2 | 3; children: ReactNode }) {
  const id = slugify(textOf(children).trim());
  const Tag = level === 2 ? "h2" : "h3";
  return (
    <Tag id={id} className="group scroll-mt-20">
      {children}
      <a href={`#${id}`} aria-label="Link to this section" className="doc-anchor">
        #
      </a>
    </Tag>
  );
}

function CodeBlock({ children }: { children: ReactNode }) {
  const code = Children.only(children) as ReactElement<{ className?: string; children?: ReactNode }>;
  const language = /language-(\w+)/.exec(code.props.className ?? "")?.[1];
  const text = textOf(code.props.children).replace(/\n$/, "");
  return (
    <div className="doc-code">
      <div className="flex h-10 items-center justify-between border-b border-line pl-4 pr-1.5">
        <span className="font-mono text-xs text-muted">{language === "sh" ? "shell" : (language ?? "text")}</span>
        <CopyButton value={text} />
      </div>
      <pre>
        <code>{text}</code>
      </pre>
    </div>
  );
}

export function DocMarkdown({ slug, markdown }: { slug: string; markdown: string }) {
  const components: Components = {
    h2: ({ children }) => <Heading level={2}>{children}</Heading>,
    h3: ({ children }) => <Heading level={3}>{children}</Heading>,
    a: ({ href = "", children }) => {
      const to = resolveHref(slug, href);
      if (!to.startsWith("/docs/")) return <a href={to}>{children}</a>;
      const [path = "", hash] = to.slice("/docs/".length).split("#");
      return (
        <Link to="/docs/$" params={{ _splat: path }} hash={hash}>
          {children}
        </Link>
      );
    },
    pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
    table: ({ children }) => (
      <div className="doc-table">
        <table>{children}</table>
      </div>
    ),
  };
  return (
    <div className="doc-prose">
      <Markdown remarkPlugins={[remarkGfm]} components={components}>
        {markdown}
      </Markdown>
    </div>
  );
}
