import Link from "next/link";
import { experiments } from "@/content/experiments";
import { conjectures } from "@/content/conjectures";
import { PageHeader } from "@/components/page-header";
import { RichText } from "@/components/rich-text";
import { Label, StatusBadge } from "@/components/ui";

export const metadata = { title: "Experiment Laboratory" };

export default function ExperimentsPage() {
  return (
    <>
      <PageHeader
        index="EXPERIMENT LABORATORY"
        eyebrow="Registry of reproducible computations"
        title="Every number here came from a run"
        lede="CPU-only experiments with exact operation counts, recorded hardware and retained raw output. A computation can refute a universal claim; it cannot establish one."
      >
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
          <span>{experiments.length} records</span>
          <span>Intel Core i5-8250U · 1.60 GHz</span>
          <span>Node 22.20.0</span>
          <span>No GPU</span>
          <span>No paid APIs</span>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="py-6">
          {experiments.map((e) => {
            const linked = conjectures.filter((c) => e.conjectureIds.includes(c.id));
            return (
              <article key={e.id} id={e.id.toLowerCase()} className="border-b border-line py-9">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="font-mono text-xs text-signal">{e.id}</span>
                  <StatusBadge status={e.status} />
                  <Label>Programme {e.programme.toUpperCase()}</Label>
                  <Label className="text-faint">{e.runtimeMs > 0 ? `${(e.runtimeMs / 1000).toFixed(2)} s` : "runtime not recorded"}</Label>
                </div>
                <h2 className="mt-3 max-w-3xl font-serif text-2xl leading-snug text-paper sm:text-3xl">{e.title}</h2>

                <div className="mt-5 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
                  <div>
                    <Label>Hypothesis</Label>
                    <RichText text={e.hypothesis} className="mt-2" />
                    <div className="mt-5">
                      <Label>Result</Label>
                      <RichText text={e.result} className="mt-2" />
                    </div>
                    <details className="group mt-5 border-t border-line pt-4">
                      <summary className="flex cursor-pointer list-none items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted hover:text-paper">
                        <span className="text-signal transition-transform group-open:rotate-90">▸</span>
                        Method, parameters and interpretation
                      </summary>
                      <div className="mt-4 grid gap-5">
                        <div>
                          <Label>Method</Label>
                          <RichText text={e.method} className="mt-2" />
                        </div>
                        <dl className="grid gap-2 sm:grid-cols-2">
                          {Object.entries(e.parameters).map(([k, v]) => (
                            <div key={k} className="border border-line p-3">
                              <dt className="label">{k}</dt>
                              <dd className="mt-1 font-mono text-[11px] leading-relaxed text-paper/80">{v}</dd>
                            </div>
                          ))}
                        </dl>
                        <div>
                          <Label>Interpretation</Label>
                          <RichText text={e.interpretation} className="mt-2" />
                        </div>
                      </div>
                    </details>
                  </div>

                  <aside className="self-start border border-line bg-panel/40 p-5">
                    <Label>Measurements</Label>
                    <dl className="mt-4 grid gap-3">
                      {e.metrics.map((m) => (
                        <div key={m.label} className="border-t border-line pt-3 first:border-t-0 first:pt-0">
                          <dt className="text-[11px] text-faint">{m.label}</dt>
                          <dd className="mt-1 font-mono text-sm text-paper">{m.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-5 border-t border-line pt-4">
                      <p className="label">Hardware</p>
                      <p className="mt-1 font-mono text-[10px] leading-relaxed text-muted">{e.hardware}</p>
                    </div>
                    <div className="mt-4">
                      <p className="label">Reproducibility</p>
                      <p className="mt-1 font-mono text-[10px] leading-relaxed text-muted">{e.reproducibility}</p>
                    </div>
                    {linked.length > 0 ? (
                      <div className="mt-4 border-t border-line pt-4">
                        <p className="label">Linked conjectures</p>
                        <ul className="mt-2 grid gap-1">
                          {linked.map((c) => (
                            <li key={c.id}>
                              <Link href={`/conjectures#${c.id.toLowerCase()}`} className="font-mono text-[11px] text-signal hover:underline">
                                {c.id}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </aside>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </>
  );
}
