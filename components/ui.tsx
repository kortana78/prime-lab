import Link from "next/link";
import type { ReactNode } from "react";

export function Label({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <span className={`label ${className}`}>{children}</span>;
}

export function SectionHeading({
  index,
  title,
  lede,
  action,
}: {
  index: string;
  title: string;
  lede?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
      <div className="max-w-2xl">
        <Label>
          <span className="text-signal">{index}</span>
          <span className="mx-2 text-faint">/</span>
          {title}
        </Label>
        <h2 className="mt-3 font-serif text-3xl leading-tight text-paper sm:text-4xl">
          {title}
        </h2>
        {lede ? <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{lede}</p> : null}
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}

const statusTone: Record<string, string> = {
  proven: "border-signal/40 text-signal",
  done: "border-signal/40 text-signal",
  complete: "border-signal/40 text-signal",
  disproven: "border-rust/50 text-rust",
  "counterexample found": "border-rust/50 text-rust",
  blocked: "border-rust/50 text-rust",
  "computationally supported": "border-amber/50 text-amber",
  "proof in progress": "border-amber/50 text-amber",
  "in progress": "border-amber/50 text-amber",
  "under investigation": "border-paper/30 text-paper",
  open: "border-line text-muted",
  new: "border-line text-muted",
  proposed: "border-line text-muted",
};

export function StatusBadge({ status, className = "" }: { status: string; className?: string }) {
  const tone = statusTone[status.toLowerCase()] ?? "border-line text-muted";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${tone} ${className}`}
    >
      <span className="h-1 w-1 rounded-full bg-current" />
      {status}
    </span>
  );
}

export function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`border border-line bg-panel/60 ${className}`}>{children}</div>
  );
}

export function Stat({
  value,
  label,
  hint,
}: {
  value: string;
  label: string;
  hint?: string;
}) {
  return (
    <div>
      <p className="font-serif text-3xl text-paper tabular-nums">{value}</p>
      <p className="label mt-1">{label}</p>
      {hint ? <p className="mt-1 text-xs text-faint">{hint}</p> : null}
    </div>
  );
}

export function ArrowLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  const cls =
    "group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-paper transition-colors hover:text-signal";
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {children}
        <span aria-hidden className="transition-transform group-hover:translate-x-0.5">↗</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
    </Link>
  );
}

export function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`prose-lab ${className}`}>{children}</div>;
}

export function KeyValue({ k, children }: { k: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-line py-3 sm:grid-cols-[9rem_1fr] sm:gap-6">
      <dt className="label pt-0.5">{k}</dt>
      <dd className="text-sm leading-relaxed text-paper/85">{children}</dd>
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="py-8 text-sm text-faint">{children}</p>;
}
