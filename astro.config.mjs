import { defineConfig } from 'astro/config';

// Before the first deployment, replace YOUR_GITHUB_USERNAME with your GitHub username.
// This starter assumes the repository will be named "framelab".
// If the repository is named YOUR_GITHUB_USERNAME.github.io, remove the base line.
export default defineConfig({
  site: 'https://Mahdihp17.github.io',
  base: '/framelab',
  output: 'static',
  trailingSlash: 'always',
});
