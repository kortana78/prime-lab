# PRIME LAB

**Beyond Prime Searching. Towards Mathematical Certainty.**

An independent mathematical research workspace for two programmes:

- **Programme A · Low-Complexity Primality Testing** — can proving primality be made fundamentally cheaper?
- **Programme B · Structural Prime Generation** — can mathematical structure guarantee the production of primes?

The site is a working research record: tasks, conjectures, experiments, proofs and a library, all with explicit epistemic statuses. It is built to be honest about what is proven, what is computed, and what is merely conjectured.

---

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- KaTeX for LaTeX in the Proof Laboratory
- No database, no GPU, no paid APIs, no external services

Research records are typed TypeScript data under `content/`, versioned in Git. That is the persistent store: records change by commit, not by a mutable database. Every collection is exportable as JSON or Markdown from `/api/export`.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run typecheck  # tsc --noEmit
npm run experiments
npm run research   # session 02 experiments (E-013..E-015)
npm run research3  # session 03 experiments (E-016..E-020)
```

The experiment script is dependency-free Node (18+). It re-runs all recorded experiments and rewrites `research/experiment-results.json` and `research/experiment-summary.md`.

## Project structure

```
app/
  page.tsx                 Homepage: objectives, investigations, conjectures, experiments, open problems, activity
  programmes/              Programme index and the two workspaces
  conjectures/             Conjecture Laboratory
  experiments/             Experiment Laboratory
  proofs/                  Proof Laboratory (LaTeX)
  tasks/                   Research task board
  library/                 Research library
  api/export/route.ts      JSON / Markdown export for every record type
components/                UI primitives, KaTeX renderer, record layout
content/                   Research records (typed)
  programmes.ts            Programme metadata and long-form notes A1, A3, A5, A6, A7, B1–B9
  tasks.ts                 25 tasks
  conjectures.ts           12 conjectures
  experiments.ts           20 experiment records
  proofs.ts                18 proof records
  library.ts               32 library entries
  activity.ts              Research activity feed
lib/types.ts               Record schema
scripts/run-experiments.mjs        Reproducible suite E-001..E-012
scripts/run-research-session-2.mjs Reproducible suite E-013..E-015
scripts/run-research-session-3.mjs Reproducible suite E-016..E-020
research/                  Generated experiment output, session notes and Lean file
```

## Research records

The schema lives in `lib/types.ts`. Every record has an identifier, a status and an explicit distinction between evidence and proof.

- **Tasks** carry a question, priority, dependencies, deliverable, status, findings and next steps.
- **Conjectures** carry definitions, supporting examples, counterexamples, proof attempts, status and history.
- **Experiments** carry a hypothesis, method, parameters, result, metrics, hardware, reproducibility instructions and interpretation.
- **Proofs** carry definitions, lemmas, theorem, proof, verification notes, references and remaining gaps.
- **Library** entries carry full bibliographic data and a link only when the source is certain.

Export examples:

```
/api/export?kind=all&format=json
/api/export?kind=all&format=markdown
/api/export?kind=conjectures&format=json
/api/export?kind=library&format=markdown
```

Available kinds: `tasks`, `conjectures`, `experiments`, `proofs`, `library`, `activity`, `programmes`, `all`.

## Computational experiments

`scripts/run-experiments.mjs` implements everything from scratch (BigInt arithmetic, sieving, Miller–Rabin, Solovay–Strassen, Lucas certificates, Lucas–Lehmer, Pollard rho):

- correctness cross-check of probabilistic tests against exhaustive primality below 100,000;
- cost profiles from 32 to 1024 bits with exact modular-multiplication counts;
- pseudoprime baselines;
- palindromic prime counts to 10 digits;
- repunit and repdigit families;
- polynomial families `n²+n+41`, `n²+1`, `2^n+1`;
- centered palindrome searches;
- Proth-type families with deterministic Lucas certificates;
- Mersenne primes up to `p = 2000`;
- Sylvester-sequence factorisation;
- base-2 Fermat/strong pseudoprime counts.

Recorded hardware: Intel Core i5-8250U @ 1.60 GHz · Windows 10.0.26200 · Node 22.20.0. Wall-clock numbers are machine-specific; modular-multiplication counts are not.

`scripts/run-research-session-2.mjs` adds:

- N−1/N+1 certificate experiments (Pocklington, Lucas N+1, a proved combined criterion);
- fixed-divisor and covering-system classification of centered palindrome classes;
- the Euclid–Mullin prime process.

Research artifacts live under `research/`: the master index, changelog, session notes, registers, raw datasets and the Lean file. See `research/INDEX.md`.

## Deployment

The site is deployed:

- Production: <https://prime-lab-gules.vercel.app>
- Repository: <https://github.com/kortana78/prime-lab>

The Vercel project is linked to the GitHub repository, so pushes to `main` can deploy automatically. No environment variables are required. Manual redeploy: `vercel --prod`.

## Honest limitations

- No energy measurements: this Windows host exposes no CPU package-energy counter and no external meter is attached. The methodology is documented; no joules are claimed.
- Formal verification is partial: Lean 4.15 is installed but Mathlib is not. `research/formal/PrimeLab.lean` compiles with core-only lemmas (proper-divisor certificates, a conditional repdigit result, four-digit palindrome divisibility). The main theorems are informal and hand-checked, not formally verified.
- Probable primes are labelled as such. A Miller–Rabin pass is a filter, not a proof. Only Lucas/Proth/Lucas–Lehmer certificates in the experiment suite are deterministic.
- The 1,000,000,000-digit target is a long-term objective, not a result. The EFF rules require a deterministic proof of a specific prime, a peer-reviewed paper and full disclosure; no construction here qualifies.
