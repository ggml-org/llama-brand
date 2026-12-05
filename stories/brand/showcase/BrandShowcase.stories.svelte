<script lang="ts" module>
	import BrandShowcase from './BrandShowcase.svelte';
	import { defineMeta } from '@storybook/addon-svelte-csf';

	// one scrolling page through the whole brand: the mark assembling, the logo overview's origin animation
	// scrolled to the end before the page moves on, its blueprint drawing itself under a pinned scroll, the
	// lockups, the five grounds stacked, the type and the real files — animated with CSS scroll-driven
	// timelines, with a fallback for browsers without them (see lib/showcase.css)
	const { Story } = defineMeta({
		parameters: {
			controls: { disable: true },
			layout: 'fullscreen'
		},
		title: 'Showcase'
	});
</script>

<Story asChild name="The brand, scrolling">
	<BrandShowcase />
</Story>
