import { Link, Outlet } from "@tanstack/react-router";
import { DepartureBoard } from "@/features/landing/DepartureBoard";

export function AuthLayout() {
  return (
    <div className="min-h-dvh md:grid md:grid-cols-2">
      <div className="grid place-items-center px-5 py-12">
        <div className="w-full max-w-[380px]">
          <Link to="/" className="mb-10 flex w-fit items-center gap-2.5 font-semibold">
            <img src="/favicon.svg" alt="" className="size-7" />
            LLM Gateway
          </Link>
          <Outlet />
        </div>
      </div>
      <aside className="hidden place-items-center border-l border-line bg-surface px-10 md:grid">
        <div className="w-full max-w-[420px]">
          <p className="mb-6 text-lg font-semibold leading-snug">When a provider fails, the next one answers.</p>
          <DepartureBoard still />
        </div>
      </aside>
    </div>
  );
}

export function AuthHeading({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-7">
      <h1 className="text-xl">{title}</h1>
      {children && <p className="mt-2 text-muted">{children}</p>}
    </div>
  );
}
