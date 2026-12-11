# Plan

## Stack

| Layer      | Choice                                               | Why                                                                                              |
| ---------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Frontend   | React + TypeScript + Vite + Tailwind CSS             | Previous experience with these tools                                                             |
| Backend    | Node.js + TypeScript + Express                       | API independent of the frontend ([decision 001](decisiones/001-api-con-express.md))              |
| Data       | PostgreSQL + Prisma                                  | Relational database I want to learn ([decision 003](decisiones/003-base-de-datos-postgresql.md)) |
| Testing    | Vitest, React Testing Library, Supertest, Playwright | Unit, integration and E2E                                                                        |
| CI         | GitHub Actions                                       | Integrated with GitHub: validates every PR                                                       |
| Deployment | Vercel (Hobby plan) + Neon                           | Frontend and API with one provider, free for a personal project                                  |

## Phases

Sessions are 2 to 3 hours. They are a rough estimate, not a commitment.

| Phase            | Deliverable                                                               | Done when                                                      | Sessions |
| ---------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------- | -------- |
| 0. Base          | Repository, structure, lint, formatting, empty CI                         | CI green on a PR                                               | 1        |
| 1. Access        | H1 and roles, database and migrations                                     | Permission tests green                                         | 2        |
| 2. Tickets       | H2 and H3, **first deployment**                                           | It is used at the public URL                                   | 2        |
| 3. Collaboration | H4, H5 and H6                                                             | Internal notes not accessible to the requester, tested via API | 2        |
| 4. Quality       | H7, accessibility, E2E, English README with screenshots                   | Accessibility review documented                                | 2        |
| 5. AI (optional) | Suggest category and priority with the Claude API, with an evaluation set | Accuracy measured against labeled cases                        | 2 to 3   |

**First milestone:** at the end of phase 2 there is a deployed application, with CI and tests.

## Way of working per feature

1. Write or review the acceptance criteria.
2. Ask Claude Code for a plan; the author decides and records the decision in [decisiones/](decisiones/).
3. Implement on a branch, with tests.
4. Open a PR: CI green, Claude Code review and author review.
5. Add the row to [metricas.md](metricas.md).

## CI/CD

- On every PR: install, lint, types, tests.
- On merge to `main`: automatic deployment, with migrations as an explicit step.
- Claude Code review on PRs (the `anthropics/claude-code-action` action exists). It needs a credential stored in GitHub secrets and **may have a cost**: check it before enabling it.

## Deployment on Vercel: what constrains the design

- The Express API runs as a serverless function: do not keep state in memory. The login attempt limit (H1) goes in the database.
- Static files are not served with `express.static()`; the frontend is published as a Vite build.
- Prisma uses the Neon pooled connection in the application and the direct connection for migrations.
- Neon suspends compute after 5 minutes of inactivity, so the first query may take a little longer.
- The Hobby plan is for personal, non-commercial use.

Limits reviewed on 2026-12-10 (confirm before deploying): [Express on Vercel](https://vercel.com/docs/frameworks/backend/express), [Hobby plan](https://vercel.com/docs/plans/hobby), [Neon pricing](https://neon.com/pricing).
