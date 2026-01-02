import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	kit: {
		// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
		// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
		// See https://svelte.dev/docs/kit/adapters for more information about adapters.
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: '200.html', // SPA fallback for Firebase Hosting
			precompress: false,
			strict: false
		}),
		alias: {
			'@components': 'src/lib/components',
			'@common': 'src/lib/components/common',
			'@ui': 'src/lib/components/ui',
			'@core': 'src/lib/components/core',
			'@svg': 'src/lib/components/svg',
			'@services': 'src/lib/utils/services',
			'@utils': 'src/lib/utils',
			'@store': 'src/lib/utils/store',
			'@types': 'src/lib/utils/types',
			'@hooks': 'src/lib/utils/hooks'
		}
	}
};

export default config;
