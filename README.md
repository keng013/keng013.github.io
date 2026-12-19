# KRITDEV LAB
Multi-app static portfolio and demo workspace. Node 22, pnpm 10.

Run `pnpm install`, `pnpm typecheck`, `pnpm build`. Serve `site/` to verify all paths. Commit lockfile before enforcing frozen installs. `pnpm demo:create 05-example` creates a registry entry and folder only; add framework and build configuration before marking ready. Production cutover requires green CI, merge and Pages source set to GitHub Actions, then manually run Deploy Lab to Pages. Legacy root index.html retained until cutover.
