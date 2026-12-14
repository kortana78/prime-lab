import { proofs } from "@/content/proofs";
import { PageHeader } from "@/components/page-header";
import { RichText } from "@/components/rich-text";
import { Label, StatusBadge } from "@/components/ui";

export const metadata = { title: "Proof Laboratory" };

export default function ProofsPage() {
  const proven = proofs.filter((p) => p.status === "Proven").length;
  return (
    <>
      <PageHeader
        index="PROOF LABORATORY"
        eyebrow="Rigorous arguments only"
        title="A computation is not a proof"
        lede="Definitions, lemmas, propositions and theorems, typeset in LaTeX and labelled by status. Numerical evidence may motivate a statement; it never discharges it."
      >
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
          <span>{proven} proven</span>
          <span>{proofs.length - proven} open or attempted</span>
          <span>Formal verification: none claimed</span>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="py-6">
          {proofs.map((p) => (
            <article key={p.id} id={p.id.toLowerCase()} className="border-b border-line py-9">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="font-mono text-xs text-signal">{p.id}</span>
                <StatusBadge status={p.status} />
                <Label>{p.area}</Label>
                <Label>Programme {p.programme.toUpperCase()}</Label>
                <Label className="text-faint">{p.origin === "prime-lab" ? "PRIME LAB" : "Established"}</Label>
              </div>
              <h2 className="mt-3 font-serif text-2xl leading-snug text-paper sm:text-3xl">{p.title}</h2>

              <div className="mt-5 border-l-2 border-line pl-5">
                <Label>Statement</Label>
                <RichText text={p.statement} className="mt-2" />
              </div>

              <details className="group mt-5" open={p.status === "Proven" ? undefined : true}>
                <summary className="flex cursor-pointer list-none items-center gap-2 border-t border-line pt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted hover:text-paper">
                  <span className="text-signal transition-transform group-open:rotate-90">▸</span>
                  Full argument
                </summary>
                <div className="mt-6 grid gap-8 lg:grid-cols-[0.85fr_1.6fr]">
                  <aside className="grid gap-6 self-start">
                    <div>
                      <Label>Definitions</Label>
                      <dl className="mt-2">
                        {p.definitions.map((d) => (
                          <div key={d.term} className="border-t border-line py-3 first:border-t-0 first:pt-0">
                            <dt className="font-mono text-[11px] text-signal">{d.term}</dt>
                            <dd className="mt-1 text-sm leading-relaxed text-paper/80">{d.meaning}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                    <div>
                      <Label>Verification</Label>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{p.verification}</p>
                    </div>
                    <div>
                      <Label>Remaining gaps</Label>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{p.gaps}</p>
                    </div>
                    <div>
                      <Label>References</Label>
                      <ul className="mt-2 grid gap-1.5">
                        {p.references.map((r, i) => (
                          <li key={i} className="text-xs leading-relaxed text-faint">
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </aside>

                  <div className="min-w-0">
                    {p.lemmas.length > 0 ? (
                      <div className="mb-8 grid gap-5">
                        <Label>Lemmas</Label>
                        {p.lemmas.map((l, i) => (
                          <div key={i} className="border border-line p-5">
                            <p className="font-serif text-lg text-paper">
                              Lemma {i + 1}. <span className="italic">{l.name}</span>
                            </p>
                            <RichText text={l.statement} className="mt-2 text-sm" />
                            <RichText text={l.proof} className="mt-3 text-sm" />
                          </div>
                        ))}
                      </div>
                    ) : null}

                    <div>
                      <Label>Theorem</Label>
                      <RichText text={p.theorem} className="mt-2 font-serif text-xl leading-snug text-paper" />
                      <div className="mt-4 border-t border-line pt-4">
                        <Label>Proof</Label>
                        <RichText text={p.proof} className="mt-2" />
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
