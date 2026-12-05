<script lang="ts">
	// The page: eight chapters on one scroll — the origin (the logo overview's own animation, scrolled, in the
	// viewer's colour mode), the hero, the pinned blueprint, the lockups, the stacked grounds, the type, the real
	// files and the outro — with a
	// cinder reading-progress hairline and chapter dots. All motion is CSS scroll-driven (see lib/showcase.css),
	// except the origin, whose morph needs a number and rides the scroll directly (see sections/Origin.svelte);
	// lib/motion.ts tracks the active chapter and plays the fallback where scroll timelines do not exist.
	import '../../../css/colors.css';
	import '../fonts/fonts.css';
	import './lib/showcase.css';
	import { onMount } from 'svelte';
	import { initScrollShowcase } from './lib/motion';
	import Hero from './sections/Hero.svelte';
	import Origin from './sections/Origin.svelte';
	import Mark from './sections/Mark.svelte';
	import Lockups from './sections/Lockups.svelte';
	import Grounds from './sections/Grounds.svelte';
	import Type from './sections/Type.svelte';
	import Works from './sections/Works.svelte';
	import Outro from './sections/Outro.svelte';

	const chapters = [
		{ id: 'origin', label: 'The origin' },
		{ id: 'overture', label: 'Overture' },
		{ id: 'mark', label: 'The mark' },
		{ id: 'lockups', label: 'Lockups' },
		{ id: 'grounds', label: 'Grounds' },
		{ id: 'type', label: 'Type' },
		{ id: 'works', label: 'In the wild' },
		{ id: 'outro', label: 'Outro' }
	];

	let root = $state<HTMLElement>();
	let active = $state('overture');

	onMount(() => {
		if (!root) return;
		return initScrollShowcase(root, (id) => (active = id));
	});

	function goTo(id: string) {
		document.getElementById(id)?.scrollIntoView({
			behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
		});
	}
</script>

<div class="showcase" bind:this={root}>
	<div class="read-progress" aria-hidden="true"></div>

	<nav class="dots" aria-label="Chapters">
		{#each chapters as chapter}
			<a
				href="##{chapter.id}"
				title={chapter.label}
				aria-label={chapter.label}
				data-active={active === chapter.id ? '' : undefined}
				onclick={(e) => {
					e.preventDefault();
					goTo(chapter.id);
				}}
			></a>
		{/each}
	</nav>

	<Origin />
	<Hero />
	<Mark />
	<Lockups />
	<Grounds />
	<Type />
	<Works />
	<Outro />
</div>
