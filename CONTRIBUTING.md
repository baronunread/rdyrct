# Contributing

Read [AGENTS.md](AGENTS.md) before changing code or UI. It explains the
project rules, the local dev commands, and the checks this repo expects.

## Checklist

1. Use bun, not npm or npx. Run `bun install` once, then `bun run dev` for
   local development. [README.md](README.md) covers setup, scenario sign-ins
   and integrations.
2. Keep the change focused. Run the checks that cover what you changed while
   iterating, then run `bun run verify` before asking for review. If formatting
   fails, run `bun run format`.
3. Add or update an e2e scenario in `tests/e2e/` for any new user-facing
   behaviour, and run the affected browser test with
   `bunx playwright test tests/e2e/<file>.pw.ts`.
4. Update docs or AGENTS.md when a rule, config var or decision changes. Copy
   follows the rules in AGENTS.md, including no em dashes.
5. Open a PR using the template. Draft PRs skip the heavy CI jobs; mark the PR
   ready for review when you want them to run.
