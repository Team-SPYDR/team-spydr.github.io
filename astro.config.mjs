// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://team-spydr.github.io',
	base: '/',
	build: {
	  assets: "assets",
	},
	fonts: [{
	  provider: fontProviders.fontsource(),
	  name: "Paper Mono",
	  cssVariable: "--font-paper-mono",
	}]
});
