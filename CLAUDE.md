# CLAUDE.md

okfit-dev's documentation site, okfit.dev, built with RSPress. Pages live under `docs/`; `pnpm run build` writes `dist/`.

- The knowledge bundles are in `bundles/shared/`, a clone of `okfit-dev/okf` that git ignores. Get it with `pnpm exec okfit bundles mount`, and bring it up to date with `pnpm exec okfit bundles update`.
- This repository's own bundle is `website`: start at `bundles/shared/bundles/website/index.md`. Its `CLAUDE.md` says which bundle a page goes in.
- Send page changes with `pnpm exec okfit bundles submit shared --topic <topic> --title "<title>"`. Never commit in the clone by hand.
- Pull requests run `.github/workflows/silk.yml`: `savvy-web/silk-action@dev` (unreleased) with an inline plan.
  Keep the plan's operations in step with the checks described in CONTRIBUTING.md.
- Commits are conventional and DCO signed off; never commit on `main`.
- Lint with `pnpm run lint` and `pnpm run lint:md`.
