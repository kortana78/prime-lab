# PRIME LAB · Master Research Index

Updated 2026-12-14. Every register is versioned in Git. Website records are the canonical structured form; this directory holds raw computation and session artifacts.

## Registers

| Register | Location | Count |
|---|---|---|
| Task register | `content/tasks.ts` · `/tasks` | 26 |
| Experiment register | `content/experiments.ts` · `/experiments` | 22 |
| Conjecture register | `content/conjectures.ts` · `/conjectures` | 12 |
| Proof register | `content/proofs.ts` · `/proofs` | 20 |
| Counterexample register | `research/counterexamples/README.md` | see entry |
| Literature register | `content/library.ts` · `/library` | 32 |
| Research changelog | `research/CHANGELOG.md` | running |
| Raw experiment data | `research/experiment-results.json`, `research/session-02/`, `research/session-03/`, `research/session-04/` | 12 + 3 + 7 + 2 records |
| Formal verification | `research/formal/PrimeLab.lean` | compiles, Lean 4.15 core |

## Stable identifiers

- `A-n`, `B-n`, `S-n` · research tasks (`content/tasks.ts`)
- `E-nnn` · experiments (`content/experiments.ts`, raw JSON in `research/`)
- `PL-P-nnn` · proofs and proof attempts (`content/proofs.ts`)
- `C-A-nnn`, `C-B-nnn` · conjectures (`content/conjectures.ts`)
- `LIB-nnn` · library entries (`content/library.ts`)
- `X-nnn` · counterexamples (none new yet)

## Research directories

- `research/programme-a/` · pointers to Programme A records and notes
- `research/programme-b/` · pointers to Programme B records and notes
- `research/shared/` · cross-programme certificate work
- `research/experiments/` · raw data and scripts index
- `research/proofs/` · proof register pointer and formal verification
- `research/conjectures/` · conjecture register pointer
- `research/counterexamples/` · counterexample register
- `research/literature/` · literature register pointer
- `research/datasets/` · machine-readable outputs
- `research/notes/` · long-form session notes

## Current summary

- 19 proof records are fully proven and 1 is an explicit attempt that does not close.
- 67 of 90 centered-palindrome digit classes are proven barren; 23 survive with probable primes. For (1,0), primes require k a power of 2; for (9,2), even k is always composite.
- The combined N−1/N+1 certificate threshold is N^(2/3) unconditionally (PL-P-016) and N^(1/3) conditional on Lenstra's DRC theorem (PL-P-019).
- Lucas V prime terms satisfy V_n mod 4n ∈ {1, 4n−1} (PL-P-020), a filter rejecting ≈99.9% of admissible indices.
- 0 Baillie–PSW survivors below 10^6 (bounded evidence, not proof).
- No energy claim (no meter), and no claim of a billion-digit prime.
