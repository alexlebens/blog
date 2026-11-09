# Agent Guidelines (Blog)

- **Git & State**: Read-only git (`status`, `diff`, `log`). Never edit `dist/` directly. Use `tmp/` for scratch files.
- **Rules & Automation**: Use Bun and Astro. Never hand-modify generated files. Run tasks via `mise run <task>` (or globally via `mrb <task>`).
- **Scripts**: Maintenance scripts are organized under `.mise/tasks/`.
- **Validation**: Validate changes with `mise run check:format`, `mise run check:lint`, `mise run check:astro`, `mise run build`, and `mise run check:links` (`mise run check:all` / `mise run test`).
