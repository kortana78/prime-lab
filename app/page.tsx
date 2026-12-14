import Link from "next/link";
import { programmes } from "@/content/programmes";
import { tasks } from "@/content/tasks";
import { conjectures } from "@/content/conjectures";
import { experiments } from "@/content/experiments";
import { proofs } from "@/content/proofs";
import { activity } from "@/content/activity";
import { ArrowLink, Label, SectionHeading, Stat, StatusBadge } from "@/components/ui";

export default function HomePage() {
  const activeTasks = tasks.filter((t) => t.status === "In progress").slice(0, 5);
  const activeConjectures = conjectures.filter((c) =>
    ["Computationally supported", "Under investigation", "New"].includes(c.status),
  ).slice(0, 4);
  const recentExperiments = experiments.slice(-3).reverse();
  const openProblems = programmes.flatMap((p) => p.openProblems.map((o) => ({ ...o, programme: p.id }))).slice(0, 5);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="rule-grid pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_72%)]" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.55fr_1fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-signal" />
              <Label>est. 2026</Label>
            </div>
            <h1 className="mt-8 max-w-3xl font-serif text-[2.7rem] leading-[1.02] tracking-tight text-paper sm:text-6xl lg:text-[4.4rem]">
              Can We Construct Primes <em className="text-signal">Without Searching</em> for Them?
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted">
              PRIME LAB works on two fronts: making primality proofs cheaper, and finding
              numerical structure strong enough to produce primes by construction. We publish
              the status of every claim — theorem, computation, conjecture or failed attempt.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ArrowLink href="/programmes">Enter the programmes</ArrowLink>
              <ArrowLink href="/conjectures">Conjecture laboratory</ArrowLink>
              <ArrowLink href="/tasks">Task board</ArrowLink>
            </div>
          </div>

          <aside className="self-end border border-line bg-panel/50 p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <Label>Research ledger</Label>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal">live records</span>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-6">
              <Stat value="2" label="Programmes" hint="Independent, shared objective" />
              <Stat value={String(tasks.length)} label="Tasks" hint="Registered and scoped" />
              <Stat value={String(experiments.length)} label="Experiments" hint="This machine, reproducible" />
              <Stat value={String(conjectures.length)} label="Conjectures" hint="Explicit statuses" />
              <Stat value={String(proofs.filter((p) => p.status === "Proven").length)} label="Proven lemmas" hint="No experiment counted as proof" />
              <Stat value="0" label="Energy claims" hint="No meter on this hardware" />
            </dl>
            <p className="mt-6 border-t border-line pt-4 font-mono text-[10px] leading-relaxed tracking-[0.04em] text-faint">
              Probable prime ≠ prime. A passing Miller–Rabin test is a filter, not a proof.
            </p>
          </aside>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <section className="py-16">
          <SectionHeading
            index="01"
            title="Two programmes"
            lede="One asks how cheaply primality can be proved. The other asks whether structure can produce primes. They meet at numbers whose N±1 is smooth."
            action={<ArrowLink href="/programmes">All programme records</ArrowLink>}
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {programmes.map((p) => (
              <Link
                key={p.id}
                href={`/programmes/${p.id.toLowerCase()}`}
                className="group flex flex-col border border-line bg-panel/40 p-6 transition-colors hover:border-signal/40 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <Label>
                    {p.code} <span className="ml-2 text-faint">/ {p.shortName}</span>
                  </Label>
                  <span className="font-mono text-xs text-faint transition-colors group-hover:text-signal">↗</span>
                </div>
                <h3 className="mt-5 max-w-sm font-serif text-2xl leading-snug text-paper sm:text-3xl">{p.name}</h3>
                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted">{p.question}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {p.domains.slice(0, 3).map((d) => (
                    <span key={d} className="border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
                      {d}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="border-t border-line py-16">
          <SectionHeading
            index="02"
            title="Current investigations"
            lede="Work that has been started and has an owner, a deliverable and a recorded state."
            action={<ArrowLink href="/tasks">Task board</ArrowLink>}
          />
          <ol className="mt-8 divide-y divide-line border-y border-line">
            {activeTasks.map((t) => (
              <li key={t.id} className="grid gap-3 py-5 sm:grid-cols-[7rem_1fr_auto] sm:items-start sm:gap-6">
                <span className="font-mono text-xs text-signal">{t.id}</span>
                <div>
                  <p className="font-serif text-lg text-paper">{t.title}</p>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">{t.question}</p>
                </div>
                <StatusBadge status={t.status} />
              </li>
            ))}
          </ol>
        </section>

        <section className="border-t border-line py-16">
          <SectionHeading
            index="03"
            title="Active conjectures"
            lede="Registered statements, each with its evidence, its counterexample search and its status."
            action={<ArrowLink href="/conjectures">Conjecture laboratory</ArrowLink>}
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {activeConjectures.map((c) => (
              <article key={c.id} className="border border-line bg-panel/30 p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-faint">{c.id}</span>
                  <StatusBadge status={c.status} />
                </div>
                <h3 className="mt-3 font-serif text-xl leading-snug text-paper">{c.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{c.statement}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-line py-16">
          <SectionHeading
            index="04"
            title="Completed experiments"
            lede="Run on an Intel i5-8250U, with operation counts and raw JSON retained. Every number on this site is reproducible from the repository."
            action={<ArrowLink href="/experiments">Experiment registry</ArrowLink>}
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {recentExperiments.map((e) => (
              <article key={e.id} className="border border-line p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-signal">{e.id}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">{e.runtimeMs > 0 ? `${(e.runtimeMs / 1000).toFixed(1)} s` : "timing n/r"}</span>
                </div>
                <h3 className="mt-3 font-serif text-lg leading-snug text-paper">{e.title}</h3>
                <dl className="mt-4 grid gap-2">
                  {e.metrics.slice(0, 3).map((m) => (
                    <div key={m.label} className="flex items-baseline justify-between gap-3 border-t border-line pt-2">
                      <dt className="text-[11px] text-faint">{m.label}</dt>
                      <dd className="text-right font-mono text-[11px] text-paper/80">{m.value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-line py-16">
          <SectionHeading
            index="05"
            title="Open mathematical problems"
            lede="Not tasks. Questions that no amount of compute in this laboratory is expected to settle."
          />
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {openProblems.map((p, i) => (
              <li key={`${p.programme}-${i}`} className="grid gap-2 py-5 sm:grid-cols-[5rem_1fr_auto] sm:items-start sm:gap-6">
                <span className="font-mono text-xs text-faint">{p.programme === "A" ? "PROG A" : "PROG B"}</span>
                <div>
                  <p className="font-serif text-lg text-paper">{p.title}</p>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">{p.detail}</p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-amber">{p.status}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-line py-16">
          <SectionHeading
            index="06"
            title="Latest research activity"
            action={<ArrowLink href="/library">Research library</ArrowLink>}
          />
          <ol className="mt-8 divide-y divide-line border-y border-line">
            {activity.slice(0, 7).map((a, i) => (
              <li key={i} className="grid gap-2 py-4 sm:grid-cols-[7rem_6rem_1fr] sm:items-baseline sm:gap-5">
                <span className="font-mono text-[11px] text-faint">{a.date}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-signal">{a.kind}</span>
                <div>
                  <p className="text-sm text-paper">{a.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">{a.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </>
  );
}
