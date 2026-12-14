import { library } from "@/content/library";
import type { LibraryType } from "@/lib/types";
import { PageHeader } from "@/components/page-header";
import { ArrowLink, Label } from "@/components/ui";

export const metadata = { title: "Research Library" };

const ORDER: LibraryType[] = ["Paper", "Book", "Algorithm", "Dataset", "Standard", "Note"];

export default function LibraryPage() {
  return (
    <>
      <PageHeader
        index="RESEARCH LIBRARY"
        eyebrow="Papers, books, algorithms, data"
        title="Standing on recorded sources"
        lede="A citation is a claim about the literature, so entries carry full bibliographic details and a link only where one is certainly the right source. Internal records are labelled as such."
      >
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">{library.length} entries</span>
          <ArrowLink href="/api/export?kind=library&format=json">Export library · JSON</ArrowLink>
          <ArrowLink href="/api/export?kind=library&format=markdown">Markdown</ArrowLink>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {ORDER.map((type) => {
          const items = library.filter((l) => l.type === type);
          if (items.length === 0) return null;
          return (
            <section key={type} className="border-b border-line py-12 last:border-b-0">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-serif text-2xl text-paper">{type === "Standard" ? "Standards & official sources" : `${type}s`}</h2>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">{items.length}</span>
              </div>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {items.map((l) => (
                  <li key={l.id} className="grid gap-3 py-5 sm:grid-cols-[6rem_1fr] sm:gap-6">
                    <div>
                      <p className="font-mono text-[11px] text-signal">{l.id}</p>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-faint">{l.year}</p>
                    </div>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-serif text-lg leading-snug text-paper">
                          {l.url ? (
                            <a href={l.url} target="_blank" rel="noreferrer" className="underline decoration-line underline-offset-4 hover:decoration-signal">
                              {l.title}
                            </a>
                          ) : (
                            l.title
                          )}
                        </h3>
                        {l.url ? <span className="font-mono text-[10px] text-signal">source ↗</span> : null}
                      </div>
                      <p className="mt-1 text-sm text-paper/70">
                        {l.authors}
                        {l.venue ? <span className="text-muted"> · {l.venue}</span> : null}
                      </p>
                      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">{l.summary}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {l.tags.map((t) => (
                          <span key={t} className="border border-line px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-faint">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <section className="py-12">
          <Label>How to read a citation here</Label>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Author, year, title and venue are the citation. A link is included only when it points to an
            official or author-hosted source. Where no certain link exists, none is invented. Internal
            entries are marked PRIME LAB and have no pretence of peer review.
          </p>
        </section>
      </div>
    </>
  );
}
