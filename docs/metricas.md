# Metrics

One row is filled in when each feature is closed. It shows how much the AI helps and where it fails.

- **Estimate without AI** is the author's estimate, written **before** starting. It is not a measurement: it is always presented as an estimate.
- **Actual** is the total time, including review and fixes.

| Date       | Feature                                         | Estimate without AI (h) | Actual (h) | Tests added | Defects found in review (who saw them: CI / Claude / author)                                                                                   | Rework                  |
| ---------- | ----------------------------------------------- | ----------------------- | ---------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| 2026-12-11 | Phase 0: repository base, quality checks and CI | not recorded            |            | 3           | None in CI (green on the first run). Lint flagged a missing `"type": "module"` in the root `package.json`; fixed before the PR (lint / Claude) | Minor: one config field |

## Lessons learned

Written down as they happen:

- Something Claude Code proposed badly and how it was detected.
- An architecture decision and its reason.
- An error that CI or the tests caught before deploying.
