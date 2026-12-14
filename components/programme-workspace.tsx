import Link from "next/link";
import type { ProgrammeMeta } from "@/lib/types";
import { tasks } from "@/content/tasks";
import { conjectures } from "@/content/conjectures";
import { experiments } from "@/content/experiments";
import { proofs } from "@/content/proofs";
import { PageHeader } from "@/components/page-header";
import { RichText } from "@/components/rich-text";
import { ArrowLink, Label, SectionHeading, StatusBadge } from "@/components/ui";

export function ProgrammeWorkspace({ programme }: { programme: ProgrammeMeta }) {
  const pTasks = tasks.filter((t) => t.programme === programme.id);
  const pConjectures = conjectures.filter((c) => c.programme === programme.id);
  const pExperiments = experiments.filter((e) => e.programme === programme.id);
  const pProofs = proofs.filter((p) => p.programme === programme.id);

  return (
    <>
      <PageHeader
        index={programme.code}
        eyebrow="Research workspace"
        title={programme.name}
        question={programme.question}
        lede={programme.objective}
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {programme.domains.map((d) => (
            <span key={d} className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
              {d}
            </span>
          ))}
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <section className="border-b border-line py-10">
          <blockquote className="max-w-3xl border-l-2 border-signal/60 pl-5 font-serif text-lg italic leading-relaxed text-paper/85 sm:text-xl">
            {programme.stance}
          </blockquote>
        </section>

        <section className="py-14">
          <SectionHeading index="01" title="Research objectives" />
          <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {programme.objectives.map((o, i) => (
              <div key={o.title} className="bg-ink p-6">
                <span className="font-mono text-[11px] text-signal">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-serif text-xl text-paper">{o.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{o.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-line py-14">
          <SectionHeading
            index="02"
            title="Approaches on the table"
            lede="Every entry is classified by whether it proves, filters or merely suggests. A probabilistic test never appears in the proof column."
          />
          <div className="mt-8 divide-y divide-line border-y border-line">
            {programme.approaches.map((a) => (
              <div key={a.name} className="grid gap-3 py-5 md:grid-cols-[1.05fr_0.95fr_1.2fr] md:gap-8">
                <div>
                  <p className="font-serif text-lg text-paper">{a.name}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-signal">{a.kind}</p>
                </div>
                <div>
                  <Label>Cost</Label>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{a.complexity}</p>
                </div>
                <div>
                  <Label>Certificate / role</Label>
                  <p className="mt-1 text-sm leading-relaxed text-paper/80">{a.certificate}</p>
                  <p className="mt-1 text-xs leading-relaxed text-faint">{a.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-line py-14">
          <SectionHeading index="03" title="Open problems" lede="Questions with no expected resolution from this laboratory's compute." />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {programme.openProblems.map((o) => (
              <li key={o.title} className="border border-line p-5">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-serif text-lg leading-snug text-paper">{o.title}</h3>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-amber">{o.status}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{o.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-line py-14">
          <SectionHeading
            index="04"
            title="Research notes"
            lede="Long-form working notes. Equations are typeset, claims are labelled, and no note is treated as a peer-reviewed paper."
          />
          <div className="mt-10 grid gap-14">
            {programme.notes.map((n) => (
              <article key={n.id} id={n.id.toLowerCase()} className="grid gap-6 lg:grid-cols-[10rem_1fr] lg:gap-12">
                <div className="lg:sticky lg:top-24 lg:self-start">
                  <p className="font-mono text-xs text-signal">{n.id}</p>
                  <p className="mt-2 font-serif text-xl leading-snug text-paper">{n.title}</p>
                </div>
                <div className="max-w-3xl">
                  {n.body.map((para, i) => (
                    <RichText key={i} text={para} className={i > 0 ? "mt-4" : ""} />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-line py-14">
          <SectionHeading index="05" title="Associated records" />
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div>
              <div className="flex items-center justify-between">
                <Label>Tasks</Label>
                <ArrowLink href="/tasks">Board</ArrowLink>
              </div>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {pTasks.map((t) => (
                  <li key={t.id} className="flex items-start gap-4 py-3">
                    <span className="w-10 shrink-0 font-mono text-[11px] text-signal">{t.id}</span>
                    <span className="flex-1 text-sm text-paper/85">{t.title}</span>
                    <StatusBadge status={t.status} />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <Label>Conjectures</Label>
                <ArrowLink href="/conjectures">Laboratory</ArrowLink>
              </div>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {pConjectures.map((c) => (
                  <li key={c.id} className="flex items-start gap-4 py-3">
                    <span className="w-16 shrink-0 font-mono text-[11px] text-signal">{c.id}</span>
                    <span className="flex-1 text-sm text-paper/85">{c.title}</span>
                    <StatusBadge status={c.status} />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <Label>Experiments</Label>
                <ArrowLink href="/experiments">Registry</ArrowLink>
              </div>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {pExperiments.map((e) => (
                  <li key={e.id} className="flex items-start gap-4 py-3">
                    <span className="w-16 shrink-0 font-mono text-[11px] text-signal">{e.id}</span>
                    <span className="flex-1 text-sm text-paper/85">{e.title}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <Label>Proof records</Label>
                <ArrowLink href="/proofs">Proof laboratory</ArrowLink>
              </div>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {pProofs.map((p) => (
                  <li key={p.id} className="flex items-start gap-4 py-3">
                    <span className="w-20 shrink-0 font-mono text-[11px] text-signal">{p.id}</span>
                    <span className="flex-1 text-sm text-paper/85">{p.title}</span>
                    <StatusBadge status={p.status} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export function ProgrammeSwitcher({ current }: { current: "A" | "B" }) {
  const other = current === "A" ? "B" : "A";
  return (
    <Link
      href={other === "A" ? "/programmes/a" : "/programmes/b"}
      className="group inline-flex items-center gap-3 border border-line px-4 py-3 transition-colors hover:border-signal/40"
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">Other programme</span>
      <span className="font-serif text-base text-paper group-hover:text-signal">Programme {other}</span>
      <span className="font-mono text-xs text-faint">→</span>
    </Link>
  );
}
