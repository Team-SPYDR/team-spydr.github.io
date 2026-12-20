// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://team-spydr.github.io',
	base: '/',
	build: {
	  assets: "assets",
	},
});
