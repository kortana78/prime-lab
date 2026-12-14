import type { ReactNode } from "react";
import { Label } from "@/components/ui";

export function PageHeader({
  index,
  eyebrow,
  title,
  question,
  lede,
  children,
}: {
  index: string;
  eyebrow: string;
  title: string;
  question?: string;
  lede?: string;
  children?: ReactNode;
}) {
  return (
    <header className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
        <div className="flex items-center gap-3">
          <Label className="text-signal">{index}</Label>
          <span className="h-px w-8 bg-line" />
          <Label>{eyebrow}</Label>
        </div>
        <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-[1.05] tracking-tight text-paper sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {question ? (
          <p className="mt-6 max-w-3xl border-l-2 border-signal/60 pl-5 font-serif text-lg italic leading-relaxed text-paper/80 sm:text-xl">
            {question}
          </p>
        ) : null}
        {lede ? (
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{lede}</p>
        ) : null}
        {children}
      </div>
    </header>
  );
}
