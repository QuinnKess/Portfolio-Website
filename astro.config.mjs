// @ts-check
import { defineConfig } from 'astro/config';

// Deployed to GitHub Pages at quinnkess.github.io/Portfolio-Website.
// The base path only applies in CI builds so local dev stays at /.
const onGitHubActions = !!process.env.GITHUB_ACTIONS;

export default defineConfig({
  site: 'https://quinnkess.github.io',
  base: onGitHubActions ? '/Portfolio-Website' : '/',
});
