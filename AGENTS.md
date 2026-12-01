# AGENTS.md

Context for AI coding agents (Claude Code, Codex, Copilot, CodeRabbit). Keep it
short and current; update it in the same PR that changes a command or convention.

## Project

Mutuals: a static Vite + React + TypeScript page that compares Instagram
followers/following from the user's own data export, entirely in the browser.
Entry: `index.html` → `src/main.tsx` → `src/App.tsx`. Pure logic lives in
`src/lib/` (zip reader, export parser, diagram geometry) with tests in
`src/lib/lib.test.ts`. Product context: `PRODUCT.md`; design direction:
`.impeccable/surfaces/index-html.md`. Never add network calls that send export
data anywhere.

## Environment

- Dev container: `.devcontainer/devcontainer.json` uses `ghcr.io/cthyuiii/universal`
  (Python 3.14 + uv, Node LTS, Go, Rust, Java 21, C/C++, gh, Claude Code).
- Use `uv` for Python (`uv add`, `uv run`), never bare `pip install`.

## Commands

- Lint everything: `pre-commit run --all-files`
- Dev server: `npm run dev`; build: `npm run build`
- Tests: `npm test` (Vitest); lint: `npm run lint` (oxlint)

## Conventions

- PR titles are Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`,
  `feat!:` for breaking). PRs are squash-merged, so the title is the commit.
- release-please owns `CHANGELOG.md`, `version.txt` and `.release-please-manifest.json`;
  don't edit them by hand.
- Ruff rules live in `ruff.toml`.
- Keep changes small and focused; add or update tests with behavior changes.

## Boundaries

- Never commit secrets, `.env` files, or credentials (gitleaks and push protection will block them).
- Don't edit `.github/workflows/` or repo settings unless the task is about CI.
