# FrameLab — GitHub Pages starter

A Persian, RTL, responsive gaming optimization hub built with Astro and custom HTML/CSS. The site is statically generated and deployed to GitHub Pages through GitHub Actions.

## Requirements

- Node.js 24 (Astro 7.5.3 requires Node.js 22.23.4 or newer)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local address printed by Astro (normally `http://localhost:4321`).

## Build

```bash
npm run build
npm run preview
```

The production website is generated into `dist/`.

## First GitHub deployment

1. Create a **public** GitHub repository named `framelab`.
2. In `astro.config.mjs`, replace `YOUR_GITHUB_USERNAME` with your GitHub username. Keep `base: '/framelab'` while the repository is named `framelab`.
3. Push the project to the `main` branch.
4. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
5. Open the **Actions** tab and check the `Deploy FrameLab to GitHub Pages` workflow.
6. After a successful deployment, the site will be available at `https://YOUR_GITHUB_USERNAME.github.io/framelab/`.

If you instead name the repository `YOUR_GITHUB_USERNAME.github.io`, remove the `base` line from `astro.config.mjs`. The published URL will then be `https://YOUR_GITHUB_USERNAME.github.io/`.

## Project structure

```text
.
├── .github/workflows/deploy.yml
├── public/
├── src/
│   ├── layouts/BaseLayout.astro
│   ├── pages/index.astro
│   └── styles/global.css
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── README.md
```

## Notes

- The first homepage is deliberately built with custom HTML and CSS. No UI framework or runtime API is required.
- No external image, font, API, or JavaScript CDN is required. The site uses system-font fallbacks and CSS artwork, so the public page is self-contained.
- The cards and search/discovery flow are starter UI. Their dedicated pages and client-side search will be added in later steps.
- The visual game tiles are CSS artwork, not official game logos or game screenshots.
