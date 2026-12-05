import { createApp, defineAsyncComponent } from 'vue';
import { BambooVue } from '#/index.js';
import App from '#visual/app.vue';
import '#visual/visual.css';

const fixtures = import.meta.glob('./fixtures/*.vue');
const params = new URLSearchParams(window.location.search);
const name = params.get('fixture') ?? '';
const loader = fixtures[`./fixtures/${name}.vue`];

document.documentElement.classList.toggle('dark', params.get('theme') === 'dark');
document.documentElement.dir = params.get('dir') === 'rtl' ? 'rtl' : 'ltr';

// Load the font before mounting, so that components that measure text on mount (tooltips,
// popovers) measure the final glyphs.
await Promise.all(
	['400', '500', '600', '700'].map((weight) =>
		document.fonts.load(`${weight} 1em "Inter Variable"`),
	),
);

createApp(App, {
	name,
	names: Object.keys(fixtures).map((path) => path.replace(/^\.\/fixtures\/|\.vue$/g, '')),
	fixture: loader ? defineAsyncComponent(loader as never) : undefined,
})
	.use(BambooVue)
	.mount('#app');
