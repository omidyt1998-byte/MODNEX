# MODNEX

MODNEX is an independent, Persian/English-focused fork of the Modrinth codebase, built to make Minecraft mods, modpacks, shaders, resource packs, datapacks and plugins easier to discover.

> MODNEX is an independent community project and is not affiliated with or endorsed by Rinth, Inc. Modrinth is referenced only to identify the upstream open-source project and API.

## Project direction

- **Brand:** MODNEX
- **Languages:** English and Persian (`fa-IR`, RTL)
- **Website stack:** Nuxt 3, Vue 3 and Tailwind CSS
- **Project data:** the existing `@modrinth/api-client` and Modrinth API
- **Approach:** preserve the upstream project, API and creator workflows while building a distinct MODNEX experience

## Repository layout

| Area | Path |
| --- | --- |
| Website | `apps/frontend` |
| API service | `apps/labrinth` |
| Desktop application | `apps/app` and `apps/app-frontend` |
| Shared UI | `packages/ui` |
| API client | `packages/api-client` |

## Development

Use the repository's pinned Node and pnpm versions. From the repository root:

```bash
pnpm install
```

For website development, follow `apps/frontend/AGENTS.md` and the upstream contributor guide. The website development command is:

```bash
pnpm web:dev
```

## Upstream and licensing

- Upstream source: https://github.com/modrinth/code
- Upstream website/API documentation: https://docs.modrinth.com/
- Review `COPYING.md` and each package's `LICENSE`/ `COPYING.md` before redistributing modified components.
- The web frontend is licensed under GNU AGPL v3 only; other packages may have separate terms.
- All Modrinth trademarks, logos and other restricted brand assets must remain excluded from MODNEX. MODNEX uses its own original brand assets.

## Status

The `modnex/initial-brand-system` branch contains the initial MODNEX document metadata, theme foundation and Persian locale registration. It is an integration starting point, not yet a completed redesign or a verified production build.
