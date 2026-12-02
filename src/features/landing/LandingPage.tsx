import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Activity, Gauge, KeyRound, MessagesSquare, Split, Wallet, Zap } from "lucide-react";
import { meQuery } from "@/api/queries";
import { DepartureBoard } from "./DepartureBoard";

const primaryLink =
  "inline-flex h-10 items-center rounded-control bg-relay px-4 text-sm font-medium text-on-relay transition-[filter,transform] hover:brightness-110 active:scale-[0.97]";
const secondaryLink =
  "inline-flex h-10 items-center rounded-control border border-line bg-surface px-4 text-sm font-medium transition-[border-color,transform] hover:border-muted active:scale-[0.97]";

const snippet = `from openai import OpenAI

client = OpenAI(
    base_url="https://your-gateway.example/v1",
    api_key="gwk_...",
)

client.chat.completions.create(
    model="fast-chat",  # a route, not a provider
    messages=[{"role": "user", "content": "Hello"}],
)`;

const steps = [
  {
    title: "Add your provider keys",
    body: "OpenAI, Anthropic, Gemini, Groq and others. Free-tier keys count. Each key is health-checked when you add it.",
  },
  {
    title: "Create a route",
    body: "Give it the model name your app will send, then list the providers to try, in order, each with its own model and timeout.",
  },
  {
    title: "Call it with a gateway key",
    body: "Point any OpenAI-compatible SDK at the gateway. Your app never holds a provider key again.",
  },
];

const features = [
  { icon: Split, title: "Fallback in order", body: "A timeout, rate limit or outage moves the request to the next provider on the route." },
  { icon: Wallet, title: "Free tiers first", body: "Spend free quotas before paid ones, per route." },
  { icon: KeyRound, title: "Budgets per key", body: "Give each gateway key a monthly limit that blocks or warns." },
  { icon: Zap, title: "Response cache", body: "Repeat requests are answered from cache. Saving a route clears it." },
  { icon: MessagesSquare, title: "Long conversations", body: "When a chat outgrows the next model's context, reorder or trim it to fit." },
  { icon: Activity, title: "Usage and logs", body: "Spend by day, route and model, and each request and response if you keep logs." },
];

export function LandingPage() {
  const { data: me } = useQuery({ ...meQuery, retry: false });

  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex max-w-280 items-center justify-between px-5 py-5 md:px-8">
        <Link to="/" className="flex items-center gap-2.5 font-semibold">
          <img src="/favicon.svg" alt="" className="size-7" />
          LLM Gateway
        </Link>
        <nav aria-label="Account" className="flex items-center gap-2">
          <Link to="/docs" className="hidden px-3 text-sm font-medium text-muted hover:text-ink sm:block">
            Docs
          </Link>
          {me ? (
            <Link to="/overview" className={primaryLink}>
              <Gauge size={16} aria-hidden className="mr-1.5" />
              Open dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" search={{ next: undefined }} className="px-3 text-sm font-medium text-muted hover:text-ink">
                Sign in
              </Link>
              <Link to="/signup" className={primaryLink}>
                Start building
              </Link>
            </>
          )}
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-280 items-center gap-12 px-5 pb-20 pt-12 md:grid-cols-[1.1fr_1fr] md:px-8 md:pb-28 md:pt-20">
          <div>
            <h1 className="rise max-w-[16ch] text-balance text-[2.5rem] leading-[1.08] tracking-[-0.02em] md:text-[3.5rem]">
              One model name. Every provider behind it.
            </h1>
            <p className="rise mt-5 max-w-[52ch] text-base text-muted" style={{ "--i": 1 } as React.CSSProperties}>
              Your app calls one OpenAI-compatible endpoint. Each route tries your providers in the order you set and
              moves to the next when one fails, so a rate limit never reaches your users.
            </p>
            <div className="rise mt-8 flex flex-wrap gap-3" style={{ "--i": 2 } as React.CSSProperties}>
              <Link to={me ? "/overview" : "/signup"} className={primaryLink}>
                {me ? "Open dashboard" : "Start building"}
              </Link>
              <a href="#how-it-works" className={secondaryLink}>
                See how it works
              </a>
            </div>
          </div>
          <div className="rise" style={{ "--i": 3 } as React.CSSProperties}>
            <DepartureBoard />
          </div>
        </section>

        <section id="how-it-works" className="border-t border-line bg-surface">
          <div className="mx-auto grid max-w-280 gap-12 px-5 py-20 md:grid-cols-2 md:px-8">
            <div>
              <h2 className="text-xl">Set up in three steps</h2>
              <ol className="mt-8 flex flex-col gap-7">
                {steps.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-relay-soft text-sm font-semibold text-relay">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-base">{step.title}</h3>
                      <p className="mt-1 max-w-[48ch] text-muted">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="min-w-0 self-center">
              <pre className="overflow-x-auto rounded-panel border border-line bg-paper p-5 font-mono text-xs leading-relaxed">
                <code>{snippet}</code>
              </pre>
              <p className="mt-3 text-xs text-muted">The only change to your code is the base URL, the key, and the model name.</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-280 px-5 py-20 md:px-8">
          <h2 className="text-xl">What a route does for you</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-3.5">
                <Icon size={20} aria-hidden className="mt-0.5 shrink-0 text-relay" />
                <div>
                  <h3 className="text-base">{title}</h3>
                  <p className="mt-1 text-muted">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto flex max-w-280 flex-wrap items-center justify-between gap-6 px-5 py-16 md:px-8">
            <div>
              <h2 className="text-xl">Make your first call in a few minutes</h2>
              <p className="mt-2 text-muted">Bring one provider key. A free tier is enough to start.</p>
            </div>
            <Link to={me ? "/overview" : "/signup"} className={primaryLink}>
              {me ? "Open dashboard" : "Start building"}
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-280 flex-wrap items-center justify-between gap-4 px-5 py-6 text-xs text-muted md:px-8">
          <Link to="/docs" className="hover:text-ink">
            Documentation
          </Link>
          <span>Self-hosted. Your keys stay on your server.</span>
        </div>
      </footer>
    </div>
  );
}
