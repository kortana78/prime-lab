import { tasks } from "@/content/tasks";
import { conjectures } from "@/content/conjectures";
import { experiments } from "@/content/experiments";
import { proofs } from "@/content/proofs";
import { library } from "@/content/library";
import { activity } from "@/content/activity";
import { programmes } from "@/content/programmes";

const collections: Record<string, unknown> = {
  tasks,
  conjectures,
  experiments,
  proofs,
  library,
  activity,
  programmes,
};

function renderValue(value: unknown, indent = ""): string[] {
  if (value === null || value === undefined) return [`${indent}_not recorded_`];
  if (typeof value === "string") {
    return value.split("\n").map((line) => `${indent}${line}`);
  }
  if (typeof value === "number" || typeof value === "boolean") {
    return [`${indent}${String(value)}`];
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return [`${indent}_none_`];
    return value.flatMap((v, i) => {
      if (typeof v === "object" && v !== null) {
        const obj = v as Record<string, unknown>;
        const head = obj.id ?? obj.title ?? `item ${i + 1}`;
        const rest = Object.entries(obj)
          .filter(([k]) => k !== "id" && k !== "title")
          .flatMap(([k, val]) => [`${indent}- **${k}**`, ...renderValue(val, `${indent}  `)]);
        return [`${indent}### ${String(head)}`, ...rest, ""];
      }
      return [`${indent}- ${String(v)}`];
    });
  }
  const obj = value as Record<string, unknown>;
  return Object.entries(obj).flatMap(([k, v]) => [`${indent}- **${k}**`, ...renderValue(v, `${indent}  `)]);
}

function toMarkdown(kind: string, payload: Record<string, unknown>): string {
  const lines = [
    `# PRIME LAB · ${kind} export`,
    "",
    `_Exported ${new Date().toISOString()} · probable prime ≠ prime · computation ≠ proof_`,
    "",
  ];
  for (const [name, value] of Object.entries(payload)) {
    lines.push(`## ${name}`, "");
    lines.push(...renderValue(value));
    lines.push("");
  }
  return lines.join("\n");
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const kind = (url.searchParams.get("kind") ?? "all").toLowerCase();
  const format = (url.searchParams.get("format") ?? "json").toLowerCase();

  if (kind !== "all" && !(kind in collections)) {
    return new Response(`Unknown record kind "${kind}". Available: all, ${Object.keys(collections).join(", ")}.`, {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
  if (format !== "json" && format !== "markdown" && format !== "md") {
    return new Response(`Unknown format "${format}". Use json or markdown.`, {
      status: 400,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }

  const payload = kind === "all" ? collections : { [kind]: collections[kind] };

  if (format === "markdown" || format === "md") {
    return new Response(toMarkdown(kind, payload), {
      headers: {
        "content-type": "text/markdown; charset=utf-8",
        "content-disposition": `attachment; filename="prime-lab-${kind}.md"`,
      },
    });
  }

  const body = {
    project: "PRIME LAB",
    exportedAt: new Date().toISOString(),
    note: "Records are versioned in Git. Probable primes and computational evidence are labelled as such.",
    records: payload,
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "content-disposition": `attachment; filename="prime-lab-${kind}.json"`,
    },
  });
}
