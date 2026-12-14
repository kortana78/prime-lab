import Link from "next/link";
import { programmes } from "@/content/programmes";
import { tasks } from "@/content/tasks";
import { conjectures } from "@/content/conjectures";
import { experiments } from "@/content/experiments";
import { proofs } from "@/content/proofs";
import { PageHeader } from "@/components/page-header";
import { Label, StatusBadge } from "@/components/ui";

export const metadata = { title: "Programmes" };

export default function ProgrammesPage() {
  return (
    <>
      <PageHeader
        index="PROGRAMMES"
        eyebrow="Two directions, one long-term target"
        title="Primality testing and structural prime generation"
        lede="The programmes are independent: one is about the cost of proof, the other about the existence of structure. They share only a standard of evidence."
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-5 py-14 md:grid-cols-2">
          {programmes.map((p) => {
            const t = tasks.filter((x) => x.programme === p.id);
            const c = conjectures.filter((x) => x.programme === p.id);
            const e = experiments.filter((x) => x.programme === p.id);
            const pr = proofs.filter((x) => x.programme === p.id);
            return (
              <article key={p.id} className="flex flex-col border border-line bg-panel/30 p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <Label className="text-signal">{p.code}</Label>
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">{p.shortName}</span>
                </div>
                <h2 className="mt-5 font-serif text-3xl leading-tight text-paper">{p.name}</h2>
                <p className="mt-4 border-l border-line pl-4 font-serif text-base italic leading-relaxed text-paper/70">
                  {p.question}
                </p>
                <div className="mt-6 grid grid-cols-4 gap-3 border-y border-line py-4">
                  {[
                    ["Tasks", t.length],
                    ["Conj.", c.length],
                    ["Exp.", e.length],
                    ["Proofs", pr.length],
                  ].map(([label, count]) => (
                    <div key={String(label)}>
                      <p className="font-serif text-2xl text-paper tabular-nums">{count}</p>
                      <p className="label mt-1">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.domains.map((d) => (
                    <span key={d} className="border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
                      {d}
                    </span>
                  ))}
                </div>
                <div className="mt-auto pt-7">
                  <Link
                    href={`/programmes/${p.id.toLowerCase()}`}
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-paper transition-colors hover:text-signal"
                  >
                    Open workspace <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <section className="border-t border-line py-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <Label>Shared task</Label>
              <p className="mt-2 max-w-xl font-serif text-xl text-paper">
                Structure buys proof. A family with smooth N±1 turns a probable prime into a theorem.
              </p>
            </div>
            <StatusBadge status="In progress" />
          </div>
        </section>
      </div>
    </>
  );
}
