## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Project Context & Coding Agent Guidelines

### Tech Stack & Architecture
- **Framework:** Astro v7 (Strict TypeScript configuration)
- **Data Engine:** Emacs Org-Mode parsed natively via `@orgajs/astro`
- **Styling:** Vanilla Modern CSS (Custom Properties, Flexbox, CSS Grid). No heavy UI frameworks.
- **Workflow:** Written in Spacemacs (.org) ──> Git Push ──> Automated Cloudflare Pages deployment.

### System Quirks & Constraints
- **Peer Dependencies:** `@orgajs/astro` has an upstream npm peer lock on Astro v5. Always append `--legacy-peer-deps` to any package installations to bypass safety checks.
- **Node Permissions:** If encountering `EACCES` or permission errors writing to the local `_cacache` directory, clear it out using `sudo chown -R $(whoami) ~/.npm`. Do not execute npm installs with `sudo`.

### Engineering Guardrails
1. **Semantic Structure:** Prioritize vanilla CSS variables and core semantic HTML5 elements (`<header>`, `<main>`, `<section>`). Avoid nested `<div>` soup.
2. **Quantitative Aesthetic:** Design should mimic clean, high-density academic journals or technical documentation layouts (Inter/system fonts, high readability contrast).
3. **No Low-Code Patterns:** Keep layout mechanics readable so the user can easily learn underlying web primitives and TypeScript routing loops.
