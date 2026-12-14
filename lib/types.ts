export type ProgrammeId = "A" | "B" | "shared";

export type TaskStatus = "Open" | "In progress" | "Blocked" | "Done";
export type Priority = "P0" | "P1" | "P2" | "P3";

export interface Task {
  id: string;
  programme: ProgrammeId;
  title: string;
  question: string;
  description: string;
  priority: Priority;
  dependencies: string[];
  deliverable: string;
  status: TaskStatus;
  findings: string;
  nextSteps: string;
  agent: string;
  updated: string;
}

export type ConjectureStatus =
  | "New"
  | "Under investigation"
  | "Computationally supported"
  | "Counterexample found"
  | "Proof in progress"
  | "Proven"
  | "Disproven";

export interface Conjecture {
  id: string;
  title: string;
  statement: string;
  programme: ProgrammeId;
  definitions: string[];
  examples: string[];
  counterexamples: string[];
  proofAttempts: { date: string; approach: string; outcome: string }[];
  status: ConjectureStatus;
  history: { date: string; note: string }[];
  origin: "established" | "prime-lab";
  references: string[];
}

export interface Experiment {
  id: string;
  title: string;
  programme: ProgrammeId;
  hypothesis: string;
  method: string;
  parameters: Record<string, string>;
  result: string;
  metrics: { label: string; value: string }[];
  runtimeMs: number;
  hardware: string;
  reproducibility: string;
  interpretation: string;
  conjectureIds: string[];
  status: "Completed" | "Running" | "Planned";
}

export interface Proof {
  id: string;
  title: string;
  area: string;
  programme: ProgrammeId;
  status: "Proven" | "Proof in progress" | "Proof attempt" | "Open";
  statement: string;
  definitions: { term: string; meaning: string }[];
  lemmas: { name: string; statement: string; proof: string }[];
  theorem: string;
  proof: string;
  verification: string;
  references: string[];
  gaps: string;
  origin: "established" | "prime-lab";
}

export type LibraryType =
  | "Paper"
  | "Book"
  | "Algorithm"
  | "Dataset"
  | "Note"
  | "Standard";

export interface LibraryEntry {
  id: string;
  type: LibraryType;
  title: string;
  authors: string;
  year: string;
  venue?: string;
  url?: string;
  summary: string;
  tags: string[];
}

export interface Activity {
  date: string;
  kind: "Task" | "Experiment" | "Conjecture" | "Proof" | "Infrastructure" | "Note";
  title: string;
  detail: string;
  href?: string;
}

export interface ProgrammeMeta {
  id: "A" | "B";
  code: string;
  name: string;
  shortName: string;
  question: string;
  objective: string;
  stance: string;
  domains: string[];
  objectives: { title: string; detail: string }[];
  approaches: {
    name: string;
    kind: string;
    complexity: string;
    certificate: string;
    role: string;
  }[];
  openProblems: { title: string; detail: string; status: string }[];
  notes: { id: string; title: string; body: string[] }[];
}
