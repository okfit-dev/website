# okfit-dev/website

The source of [okfit.dev](https://okfit.dev), okfit's documentation site, built with [RSPress](https://rspress.rs). Pages live under [`docs/`](docs).

## Development

```bash
pnpm install
pnpm run lint
pnpm run lint:md
pnpm run dev
pnpm run build
```

Pull requests are checked by [`silk.yml`](.github/workflows/silk.yml), which runs
[savvy-web/silk-action](https://github.com/savvy-web/silk-action) two ways: with an inline plan (the required
Silk checks), and with the plan the Savvy Web bot builds from this repository's recipe and dispatches (Silk plan).
Commits are conventional and signed off ([DCO](DCO)). See [CONTRIBUTING.md](CONTRIBUTING.md).
