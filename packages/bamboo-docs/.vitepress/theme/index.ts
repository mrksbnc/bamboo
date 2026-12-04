import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import ExampleFrame from '#/theme/components/ExampleFrame.vue';
import LandingHome from '#/theme/LandingHome.vue';
import '#/theme/style.css';
import '#/theme/tailwind.css';
import '@mrksbnc/bamboo-vue/lib.css';
import 'virtual:group-icons.css';

export default {
	extends: DefaultTheme,
	enhanceApp({ app }) {
		app.component('ExampleFrame', ExampleFrame);
		app.component('LandingHome', LandingHome);
	},
} satisfies Theme;
