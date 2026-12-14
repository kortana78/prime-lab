import Link from "next/link";

const links = [
  { href: "/programmes", label: "Programmes" },
  { href: "/conjectures", label: "Conjectures" },
  { href: "/experiments", label: "Experiments" },
  { href: "/proofs", label: "Proofs" },
  { href: "/tasks", label: "Tasks" },
  { href: "/library", label: "Library" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-4 sm:px-8">
        <Link href="/" className="group flex items-baseline gap-3">
          <span className="font-serif text-[1.35rem] leading-none tracking-tight text-paper">
            PRIME<span className="text-signal">·</span>LAB
          </span>
          <span className="label hidden md:inline">Independent mathematical research</span>
        </Link>
        <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="label transition-colors hover:text-paper"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
