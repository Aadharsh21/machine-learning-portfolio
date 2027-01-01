import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { ACCENT_BG } from "@/components/site/accent";
import { loadEngine, REPO_URL } from "@/lib/engine";
import { PROJECTS, pageHead, PROFILE_URL } from "@/lib/site";
import { warmEngine } from "@/lib/warm";

const LEDE =
  "Four projects I rebuilt from my first notebooks into properly evaluated models. Each one was trained in Python, graded the way it would really be used, and runs live in your browser with no server.";

export const Route = createFileRoute("/")({
  head: () => pageHead({ title: "Machine learning projects", description: LEDE, path: "/" }),
  component: Home,
});

const LINEAGE = [
  { step: "Public datasets", note: "Kaggle and UCI" },
  { step: "Train and grade in Python", note: "time splits, real base rates" },
  { step: "Export as JSON", note: "trees, weights, reference results" },
  { step: "TypeScript engine", note: "no dependencies" },
  { step: "Your browser", note: "nothing sent to a server" },
];

/** Loads the real engine once the page is idle, so the pill reports what actually happened. */
function EngineStatus() {
  const [state, setState] = useState<{ kind: "idle" | "ready" | "failed"; version?: string }>({
    kind: "idle",
  });
  useEffect(() => {
    let live = true;
    const start = () =>
      loadEngine()
        .then((e) => live && setState({ kind: "ready", version: e.VERSION }))
        .catch(() => live && setState({ kind: "failed" }));
    const ric = (window as { requestIdleCallback?: (cb: () => void) => number })
      .requestIdleCallback;
    const id = ric ? ric(start) : window.setTimeout(start, 600);
    return () => {
      live = false;
      if (!ric) window.clearTimeout(id);
    };
  }, []);
  const label =
    state.kind === "ready"
      ? `Engine ${state.version} loaded in this browser`
      : state.kind === "failed"
        ? "The engine could not load here"
        : "Loading the engine in your browser";
  return (
    <p
      className="inline-flex items-center gap-2 rounded-full border border-rule-strong px-3 py-1.5 text-sm text-ink-2"
      role="status"
    >
      <span
        aria-hidden
        className={`h-2 w-2 rounded-full ${
          state.kind === "ready"
            ? "bg-insurance"
            : state.kind === "failed"
              ? "bg-critical"
              : "animate-pulse bg-ink-3 motion-reduce:animate-none"
        }`}
      />
      {label}
    </p>
  );
}

function Home() {
  return (
    <main className="page-wrap">
      <section className="pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <EngineStatus />
        </div>
        <h1 className="mt-8 font-condensed text-5xl leading-[0.98] text-ink sm:text-7xl lg:text-[5.5rem]">
          <span className="reveal-line">
            <span style={{ animationDelay: "40ms" }}>My first ML notebooks,</span>
          </span>
          <span className="reveal-line">
            <span style={{ animationDelay: "140ms" }} className="text-ink-3">
              rebuilt and graded for real.
            </span>
          </span>
        </h1>
        <p
          className="rise mt-7 max-w-2xl font-serif text-xl leading-relaxed text-ink-2 sm:text-2xl"
          style={{ animationDelay: "260ms" }}
        >
          {LEDE}
        </p>
      </section>

      <section aria-labelledby="regrade-h" className="border-t border-ink">
        <div className="flex flex-wrap items-baseline justify-between gap-2 py-4">
          <h2 id="regrade-h" className="text-sm font-semibold tracking-wide text-ink uppercase">
            The regrade
          </h2>
          <p className="text-sm text-ink-3">
            First version <span aria-hidden>→</span> rebuilt version
          </p>
        </div>
        <ol>
          {PROJECTS.map((p, i) => (
            <li key={p.slug} className="border-t border-rule">
              <Link
                to={p.path}
                onMouseEnter={warmEngine}
                onFocus={warmEngine}
                onTouchStart={warmEngine}
                className="group relative grid grid-cols-1 gap-x-8 gap-y-5 py-8 transition-colors duration-150 hover:bg-surface focus-visible:bg-surface md:grid-cols-[3.5rem_minmax(0,1.1fr)_minmax(0,1.6fr)_2.75rem] md:items-start md:px-3"
              >
                <span className="flex items-center gap-3 md:block md:pt-3">
                  <span className={`block h-1 w-8 rounded-full ${ACCENT_BG[p.accent]}`} />
                  <span className="tabular mt-0 text-sm text-ink-3 md:mt-3 md:block">0{i + 1}</span>
                </span>
                <span className="min-w-0">
                  <span className="block font-condensed text-3xl text-ink sm:text-4xl">
                    {p.title}
                  </span>
                  <span className="mt-2 block font-serif text-lg leading-snug text-ink-2">
                    {p.question}
                  </span>
                </span>
                <span className="grid min-w-0 grid-cols-2 gap-5">
                  {p.facts.map((f, j) => (
                    <span key={f.label} className="min-w-0">
                      <span className="flex flex-wrap items-baseline gap-x-3">
                        <span className="tabular relative text-lg text-ink-3">
                          <span className="sr-only">from </span>
                          {f.from}
                          <span
                            aria-hidden
                            className="strike absolute inset-x-[-2px] top-1/2 h-[2px] bg-ink-3"
                            style={{ animationDelay: `${420 + i * 110 + j * 60}ms` }}
                          />
                        </span>
                        <span className="reveal-line">
                          <span
                            className={
                              "font-condensed tabular text-4xl leading-none text-ink sm:text-5xl"
                            }
                            style={{ animationDelay: `${600 + i * 110 + j * 60}ms` }}
                          >
                            <span className="sr-only">to </span>
                            {f.value}
                          </span>
                        </span>
                      </span>
                      <span className="mt-2 block text-sm text-ink-3">{f.label}</span>
                    </span>
                  ))}
                </span>
                <span
                  aria-hidden
                  className="hidden h-11 w-11 items-center self-center justify-center rounded-full border border-rule-strong text-ink transition-transform duration-150 ease-out group-hover:translate-x-1 md:flex"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink md:hidden">
                  Open the model <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="fit-h" className="mt-20 border-t border-ink pt-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div>
            <h2 id="fit-h" className="font-condensed text-4xl text-ink">
              Nothing here runs on a server
            </h2>
            <p className="mt-4 max-w-xl font-serif text-lg leading-relaxed text-ink-2">
              The browser engine reproduces the Python models: the same probabilities to within{" "}
              <span className="whitespace-nowrap">1e-9</span> and the same explanations to within{" "}
              <span className="whitespace-nowrap">1e-8</span>. Every number on these pages is
              computed on your machine.
            </p>
            <Link
              to="/how-it-works"
              onMouseEnter={warmEngine}
              onFocus={warmEngine}
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-sm bg-ink px-4 py-2 text-sm font-semibold text-page transition-transform duration-100 active:scale-[0.97]"
            >
              Run the parity checks yourself <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <ol className="relative">
            <span aria-hidden className="absolute top-3 bottom-3 left-[7px] w-px bg-rule-strong" />
            {LINEAGE.map((s, i) => (
              <li key={s.step} className="relative flex gap-5 pb-6 last:pb-0">
                <span
                  aria-hidden
                  className={`relative mt-1.5 h-[15px] w-[15px] shrink-0 rounded-full border-2 ${
                    i === LINEAGE.length - 1 ? "border-ink bg-ink" : "border-rule-strong bg-page"
                  }`}
                />
                <span>
                  <span className="block font-semibold text-ink">{s.step}</span>
                  <span className="block text-sm text-ink-3">{s.note}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="who-h"
        className="mt-20 flex flex-col gap-6 rounded-lg bg-surface p-6 sm:p-8 md:flex-row md:items-center md:justify-between"
      >
        <div>
          <h2 id="who-h" className="font-condensed text-3xl text-ink">
            Made by Aadharsh Arunn
          </h2>
          <p className="mt-2 max-w-xl text-ink-2">
            Computer Systems Engineering at Arizona State University, graduating May 2027. I build
            tools that test and speed up AI coding agents, and I'm looking for full-time roles from
            summer 2027.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={PROFILE_URL}
            className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-ink px-4 py-2 text-sm font-semibold text-page transition-transform duration-100 active:scale-[0.97]"
          >
            More about me <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
          <a
            href={REPO_URL}
            className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-rule-strong px-4 py-2 text-sm font-semibold text-ink hover:bg-page"
          >
            The code <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </section>
    </main>
  );
}
