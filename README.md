# jcoulaud.com

My personal site: an index of the side projects I built over the years.

Astro, TypeScript and plain CSS. Static files on Cloudflare Workers.

## Run

```sh
bun install
bun run dev
```

Before a commit: `bun run typecheck` and `bun run format`.

## Change a project

Edit `src/data/projects.ts`. For a new screenshot, run `bun run shots <name>`. The image scripts need Chromium once: `bunx playwright install chromium`.

## Deploy

Every push to `main` deploys through GitHub Actions. The workflow needs:

- secret `CLOUDFLARE_API_TOKEN`: a Cloudflare token with Workers Scripts edit access
- variable `CLOUDFLARE_ACCOUNT_ID`
- variable `PUBLIC_POSTHOG_KEY`, optional: without it, the site has no analytics

## License

MIT for the code. The avatar, screenshots, project icons and project data are not included. See [LICENSE](LICENSE).
