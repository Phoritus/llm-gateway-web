import { clsx } from "clsx";

// A route drawn as a departure board: groq is rate limited, gemini answers,
// openai is never needed. Timings live in styles.css on one 6 s cycle. Without
// `board-live` every status shows its final value, which is the still board.
export function DepartureBoard({ still = false }: { still?: boolean }) {
  return (
    <figure
      className={clsx("rounded-panel border border-line bg-surface p-4 sm:p-5", !still && "board-live")}
      aria-label="Route fast-chat: groq was rate limited, gemini answered in 412 ms, openai was not needed"
    >
      <div className="mb-3 flex items-baseline justify-between gap-3 px-1">
        <span className="text-sm text-muted">
          Route <span className="font-mono text-xs text-ink">fast-chat</span>
        </span>
        <span className="text-xs text-muted">Up to 3 tries</span>
      </div>
      <ol className="flex flex-col gap-2">
        <Row n={1} numClass="board-num-failed bg-fault text-white" provider="groq" model="llama-3.3-70b">
          <span className="board-waiting text-muted">Waiting</span>
          <span className="board-failed text-fault">429 rate limited</span>
        </Row>
        <Row n={2} numClass="board-num-answered bg-relay text-on-relay" provider="gemini" model="gemini-2.5-flash">
          <span className="board-waiting-2 text-muted">Waiting</span>
          <span className="board-trying text-caution">Trying</span>
          <span className="board-answered text-relay">200 in 412 ms</span>
        </Row>
        <Row n={3} numClass="bg-line text-ink" provider="openai" model="gpt-4.1-mini">
          <span className="text-muted">Not needed</span>
        </Row>
      </ol>
      <figcaption className="board-trail mt-3 overflow-x-auto rounded-control bg-relay-soft px-3 py-2 font-mono text-xs text-ink whitespace-nowrap">
        X-Fallback-Trail: groq:429, gemini:200
      </figcaption>
    </figure>
  );
}

function Row({
  n,
  numClass,
  provider,
  model,
  children,
}: {
  n: number;
  numClass: string;
  provider: string;
  model: string;
  children: React.ReactNode;
}) {
  return (
    <li className="grid grid-cols-[24px_minmax(0,1fr)_auto] items-center gap-3 rounded-control bg-paper px-3 py-2.5">
      <span className={clsx("grid size-6 place-items-center rounded-full text-xs font-semibold", numClass)}>{n}</span>
      <span className="min-w-0 sm:grid sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:items-center sm:gap-3">
        <span className="block text-sm">{provider}</span>
        <span className="block truncate font-mono text-xs text-muted">{model}</span>
      </span>
      <span className="board-status text-sm font-medium">{children}</span>
    </li>
  );
}
