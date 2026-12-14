import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-lg text-paper">
            PRIME<span className="text-signal">·</span>LAB
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
            Beyond prime searching. Towards mathematical certainty. Every claim on
            this site carries an explicit epistemic status: theorem, conjecture,
            computation, or proposal.
          </p>
        </div>
        <div>
          <p className="label">Records</p>
          <ul className="mt-3 grid gap-2 text-sm text-muted">
            <li>
              <Link className="hover:text-paper" href="/api/export?kind=all&format=json">
                Export all records · JSON
              </Link>
            </li>
            <li>
              <Link className="hover:text-paper" href="/api/export?kind=all&format=markdown">
                Export all records · Markdown
              </Link>
            </li>
            <li>
              <Link className="hover:text-paper" href="/tasks">
                Research task board
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="label">Standards</p>
          <ul className="mt-3 grid gap-2 text-sm text-muted">
            <li>No fabricated results</li>
            <li>Reproducible computations</li>
            <li>Counterexamples before proofs</li>
            <li>Probable ≠ proven</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-5 sm:px-8">
          <p className="label">© 2026 PRIME LAB</p>
          <p className="label">Records versioned in Git · Static-first · CPU-only</p>
        </div>
      </div>
    </footer>
  );
}
