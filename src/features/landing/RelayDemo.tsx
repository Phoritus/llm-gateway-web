// One looping request: it reaches the first provider, is rate limited, falls
// to the second and comes back. Every timed element shares the 6 s cycle in
// styles.css, and its resting style is the finished state, so with reduced
// motion, or with `still`, the panel shows the whole trail at once.
export function RelayDemo({ still = false }: { still?: boolean }) {
  return (
    <figure className={`${still ? "relay-demo-still" : "relay-demo"} rounded-panel border border-line bg-surface p-5 sm:p-6`} aria-label="A request falling back from a rate-limited provider to the next one">
      <div className="relative">
        <span aria-hidden className="absolute left-2.75 top-8 h-32 w-0.5 bg-line" />
        <span aria-hidden className="relay-demo-trail absolute left-2.75 top-8 h-32 w-0.5 origin-top bg-relay" />
        <span aria-hidden className="relay-demo-packet absolute left-1.75 top-[27px] size-2.5 rounded-full bg-relay" />

        <Row marker={<span className="size-6 rounded-full border-2 border-line bg-surface" />}>
          <p className="text-sm text-muted">Your app sends</p>
          <p className="font-mono text-xs">model: "fast-chat"</p>
        </Row>
        <Row marker={<span className="relay-demo-stop1 grid size-6 place-items-center rounded-full bg-fault text-[11px] font-semibold text-white">1</span>}>
          <p className="text-sm">
            groq <span className="font-mono text-xs text-muted">llama-3.3-70b</span>
          </p>
          <p className="relay-demo-fail text-xs text-fault">429 rate limited, trying the next</p>
        </Row>
        <Row marker={<span className="relay-demo-stop2 grid size-6 place-items-center rounded-full bg-relay text-[11px] font-semibold text-on-relay">2</span>}>
          <p className="text-sm">
            gemini <span className="font-mono text-xs text-muted">gemini-2.5-flash</span>
          </p>
          <p className="relay-demo-ok text-xs text-relay">200 in 412 ms</p>
        </Row>
      </div>
      <figcaption className="relay-demo-reply mt-2 rounded-control bg-relay-soft px-3 py-2 font-mono text-xs text-ink">
        X-Fallback-Trail: groq:429, gemini:200
      </figcaption>
    </figure>
  );
}

function Row({ marker, children }: { marker: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="relative flex h-16 items-center gap-4">
      <div className="relative z-10 grid w-6 place-items-center">{marker}</div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
