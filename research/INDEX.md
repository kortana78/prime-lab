# PRIME LAB · Master Research Index

Updated 2026-12-14. Every register is versioned in Git. Website records are the canonical structured form; this directory holds raw computation and session artifacts.

## Registers

| Register | Location | Count |
|---|---|---|
| Task register | `content/tasks.ts` · `/tasks` | 24 |
| Experiment register | `content/experiments.ts` · `/experiments` | 15 |
| Conjecture register | `content/conjectures.ts` · `/conjectures` | 10 |
| Proof register | `content/proofs.ts` · `/proofs` | 15 |
| Counterexample register | `research/counterexamples/README.md` | see entry |
| Literature register | `content/library.ts` · `/library` | 32 |
| Research changelog | `research/CHANGELOG.md` | running |
| Raw experiment data | `research/experiment-results.json`, `research/session-02/experiment-results.json` | 12 + 3 records |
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

- 8 proof records are fully proven, plus 6 new proven records this session (14 proven total), and 1 explicit proof attempt that does not close.
- 67 of 90 centered-palindrome digit classes are proven barren; 23 survive with probable primes.
- 15 of 15 structured primes certified in E-013; 0 false certificates on composites.
- No energy claim (no meter), and no claim of a billion-digit prime.
