# Help desk (helpdesk-demo)

A support ticket application for small companies. A personal project that goes through a complete development workflow with Claude Code: requirements, plan, implementation, tests, review, CI and deployment.

> Status: **Phase 0 (base)**. Structure, quality checks and CI are in place; there are no features yet.

## Structure

| Folder  | Contents                                           |
| ------- | -------------------------------------------------- |
| `api/`  | API with Node, TypeScript and Express              |
| `web/`  | Frontend with React, TypeScript, Vite and Tailwind |
| `docs/` | Requirements, plan, decisions and metrics          |

It is a monorepo using npm workspaces: a single `npm ci` installs everything.

## Running it

Requires Node 24 (see `.nvmrc`).

```bash
npm ci                          # install dependencies
cp api/.env.example api/.env    # local configuration (not committed to the repository)
npm run dev -w api              # API at http://localhost:3000 (GET /health)
npm run dev -w web              # frontend at http://localhost:5173
```

## Languages

The interface is available in English and Spanish. The language is the saved choice, then the browser language, then English. Translations live in `web/src/i18n/en.json` and `es.json`; both must have the same keys, which a test checks. The API sends error codes, not text, and the frontend translates them.

## Quality checks

CI runs the same commands on every pull request:

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
```

`npm run format` applies Prettier formatting.

## Documents

The design notes in `docs/` are written in English; the file names are kept in Spanish.

| Document                                         | Purpose                                            |
| ------------------------------------------------ | -------------------------------------------------- |
| [docs/requerimientos.md](docs/requerimientos.md) | What the application does and how we know it works |
| [docs/plan.md](docs/plan.md)                     | Phases, stack and order of work                    |
| [docs/decisiones/](docs/decisiones/)             | Technical decisions and their reasons              |
| [docs/metricas.md](docs/metricas.md)             | Log of times, tests and defects                    |
| [CLAUDE.md](CLAUDE.md)                           | Rules for Claude Code in this project              |

## Origin rule

This is a standalone project, written from scratch with invented data, to show a complete development workflow.
