import { tasks } from "@/content/tasks";
import { PageHeader } from "@/components/page-header";
import { RichText } from "@/components/rich-text";
import { Label, StatusBadge } from "@/components/ui";

export const metadata = { title: "Research Task Board" };

const GROUPS = [
  { id: "A" as const, title: "Programme A · Primality testing" },
  { id: "B" as const, title: "Programme B · Prime generation" },
  { id: "shared" as const, title: "Shared · Certificates, verification, infrastructure" },
];

export default function TasksPage() {
  const done = tasks.filter((t) => t.status === "Done").length;
  const progress = tasks.filter((t) => t.status === "In progress").length;
  const open = tasks.filter((t) => t.status === "Open").length;

  return (
    <>
      <PageHeader
        index="RESEARCH TASK BOARD"
        eyebrow="Scoped work across independent agents"
        title="What is being worked on, and what is next"
        lede="Every task has an owner, a deliverable, dependencies and a recorded finding. Failed approaches stay on the board with their outcome."
      >
        <div className="mt-8 flex flex-wrap gap-2">
          <StatusBadge status="Done" />
          <span className="mr-4 font-mono text-[11px] text-faint">{done}</span>
          <StatusBadge status="In progress" />
          <span className="mr-4 font-mono text-[11px] text-faint">{progress}</span>
          <StatusBadge status="Open" />
          <span className="font-mono text-[11px] text-faint">{open}</span>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {GROUPS.map((group) => {
          const items = tasks.filter((t) => t.programme === group.id);
          return (
            <section key={group.id} className="border-b border-line py-12 last:border-b-0">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-serif text-2xl text-paper">{group.title}</h2>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">{items.length} tasks</span>
              </div>
              <ol className="mt-6 divide-y divide-line border-y border-line">
                {items.map((t) => (
                  <li key={t.id} id={t.id.toLowerCase()} className="py-5">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <span className="w-10 font-mono text-xs text-signal">{t.id}</span>
                      <StatusBadge status={t.status} />
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-amber">{t.priority}</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">{t.agent}</span>
                      <span className="ml-auto font-mono text-[10px] text-faint">{t.updated}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl leading-snug text-paper">{t.title}</h3>
                    <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted">{t.question}</p>
                    <details className="group mt-3">
                      <summary className="flex cursor-pointer list-none items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-faint hover:text-paper">
                        <span className="text-signal transition-transform group-open:rotate-90">▸</span>
                        Scope, findings and next steps
                      </summary>
                      <div className="mt-4 grid gap-5 border-l border-line pl-5 lg:grid-cols-2">
                        <div>
                          <Label>Description</Label>
                          <RichText text={t.description} className="mt-1 text-sm" />
                        </div>
                        <div>
                          <Label>Expected deliverable</Label>
                          <RichText text={t.deliverable} className="mt-1 text-sm" />
                        </div>
                        <div>
                          <Label>Findings</Label>
                          <RichText text={t.findings} className="mt-1 text-sm" />
                        </div>
                        <div>
                          <Label>Next steps</Label>
                          <RichText text={t.nextSteps} className="mt-1 text-sm" />
                        </div>
                        <div className="lg:col-span-2">
                          <Label>Dependencies</Label>
                          <p className="mt-1 font-mono text-[11px] text-muted">
                            {t.dependencies.length ? t.dependencies.join(" · ") : "None"}
                          </p>
                        </div>
                      </div>
                    </details>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </>
  );
}
