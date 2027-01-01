import { useRouterState } from "@tanstack/react-router";
import { usePageCreditValue } from "@/lib/credits";
import { REPO_URL } from "@/lib/engine";
import { PROFILE_URL, PROJECTS } from "@/lib/site";

export function Footer() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const pageCredit = usePageCreditValue();
  const project = PROJECTS.find((p) => p.path === path);
  const credits = project ? [project.credit] : path === "/" ? PROJECTS.map((p) => p.credit) : [];
  return (
    <footer className="mt-24 border-t border-rule">
      <div className="page-wrap space-y-2 py-8 text-sm text-ink-3">
        <p className="text-ink-2">
          Built by Aadharsh Arunn. Models are trained in Python and run in your browser; nothing is
          sent to a server.
        </p>
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          <a href={PROFILE_URL} className="underline underline-offset-2 hover:text-ink">
            aadharsh.vercel.app
          </a>
          <a
            href="https://github.com/Aadharsh21"
            className="underline underline-offset-2 hover:text-ink"
          >
            GitHub
          </a>
          <a href={REPO_URL} className="underline underline-offset-2 hover:text-ink">
            Source for the models
          </a>
        </p>
        {pageCredit ? (
          <p>
            {pageCredit.map((part, i) =>
              typeof part === "string" ? (
                <span key={i}>{part}</span>
              ) : (
                <a key={i} href={part.href} className="underline underline-offset-2 hover:text-ink">
                  {part.text}
                </a>
              ),
            )}
          </p>
        ) : (
          credits.map((c) => <p key={c}>{c}</p>)
        )}
      </div>
    </footer>
  );
}
