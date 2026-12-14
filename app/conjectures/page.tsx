import { conjectures } from "@/content/conjectures";
import { PageHeader } from "@/components/page-header";
import { RichText } from "@/components/rich-text";
import { KeyValue, Label, StatusBadge } from "@/components/ui";

export const metadata = { title: "Conjecture Laboratory" };

const STATUS_ORDER = [
  "New",
  "Under investigation",
  "Computationally supported",
  "Proof in progress",
  "Proven",
  "Counterexample found",
  "Disproven",
];

function Bullets({ items }: { items: string[] }) {
  if (items.length === 0) return <p className="text-sm text-faint">None recorded.</p>;
  return (
    <ul className="grid gap-2">
      {items.map((x, i) => (
        <li key={i} className="relative pl-4 text-sm leading-relaxed text-paper/80 before:absolute before:left-0 before:text-faint before:content-['–']">
          {x}
        </li>
      ))}
    </ul>
  );
}

export default function ConjecturesPage() {
  const counts = STATUS_ORDER.map((s) => ({ status: s, n: conjectures.filter((c) => c.status === s).length })).filter(
    (x) => x.n > 0,
  );

  return (
    <>
      <PageHeader
        index="CONJECTURE LABORATORY"
        eyebrow="Registered statements"
        title="What we believe, and exactly why"
        lede="A conjecture is not a result. Each record carries its definitions, its supporting examples, its counterexample search, its failed attempts and a status that is never upgraded by enthusiasm."
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {counts.map((c) => (
            <span key={c.status} className="flex items-center gap-2 border border-line px-3 py-1.5">
              <StatusBadge status={c.status} />
              <span className="font-mono text-[11px] text-faint">{c.n}</span>
            </span>
          ))}
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="py-6">
          {conjectures.map((c) => (
            <article key={c.id} id={c.id.toLowerCase()} className="border-b border-line py-9">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="font-mono text-xs text-signal">{c.id}</span>
                <StatusBadge status={c.status} />
                <Label>Programme {c.programme.toUpperCase()}</Label>
                <Label className="text-faint">{c.origin === "prime-lab" ? "PRIME LAB" : "Established"}</Label>
              </div>
              <h2 className="mt-3 font-serif text-2xl leading-snug text-paper sm:text-3xl">{c.title}</h2>
              <RichText text={c.statement} className="mt-3 max-w-3xl" />

              <details className="group mt-5 border-t border-line pt-4">
                <summary className="flex cursor-pointer list-none items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-paper">
                  <span className="text-signal transition-transform group-open:rotate-90">▸</span>
                  Full record
                </summary>
                <div className="mt-6 grid gap-8 lg:grid-cols-2">
                  <div>
                    <Label>Definitions</Label>
                    <div className="mt-3">
                      <dl>
                        {c.definitions.map((d, i) => (
                          <div key={i} className="border-t border-line py-3 first:border-t-0 first:pt-0">
                            <RichText text={d} />
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                  <div className="grid gap-6">
                    <div>
                      <Label>Supporting examples</Label>
                      <div className="mt-3">
                        <Bullets items={c.examples} />
                      </div>
                    </div>
                    <div>
                      <Label>Counterexamples</Label>
                      <div className="mt-3">
                        <Bullets items={c.counterexamples} />
                      </div>
                    </div>
                  </div>
                  <div>
                    <Label>Proof attempts</Label>
                    <div className="mt-3 grid gap-3">
                      {c.proofAttempts.length === 0 ? (
                        <p className="text-sm text-faint">None recorded.</p>
                      ) : (
                        c.proofAttempts.map((a, i) => (
                          <div key={i} className="border border-line p-4">
                            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">{a.date}</p>
                            <p className="mt-2 text-sm text-paper/80">{a.approach}</p>
                            <p className="mt-2 text-sm text-muted">{a.outcome}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                  <div className="grid gap-6">
                    <div>
                      <Label>Research history</Label>
                      <dl className="mt-3">
                        {c.history.map((h, i) => (
                          <KeyValue key={i} k={h.date}>
                            {h.note}
                          </KeyValue>
                        ))}
                      </dl>
                    </div>
                    <div>
                      <Label>References</Label>
                      <div className="mt-3">
                        <Bullets items={c.references} />
                      </div>
                    </div>
                  </div>
                </div>
              </details>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
