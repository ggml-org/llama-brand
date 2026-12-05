<script lang="ts">
	// The overture: the mark assembles itself on load — the two blades slide in along the shared edge they meet
	// on — over a watermark of the same icon drifting the other way as the hero scrolls out.
	import { onMount } from 'svelte';

	const UPPER_BLADE =
		'M240 392H0L199.602 46.0254C216.032 17.5463 246.411 3.25756e-05 279.29 0H466.154L240 392Z';
	const LOWER_BLADE =
		'M600 392L504.249 558L504.137 557.929C487.252 584.069 458.193 600 426.864 600H120L240 392H600Z';

	// the hero is no longer the first thing on the page, so the blades wait for it to be seen before they
	// assemble; once played, they stay
	let section = $state<HTMLElement>();
	let played = $state(false);

	onMount(() => {
		const io = new IntersectionObserver(
			(entries) => {
				if (entries.some((e) => e.isIntersecting)) {
					played = true;
					io.disconnect();
				}
			},
			{ threshold: 0.35 }
		);
		io.observe(section!);
		return () => io.disconnect();
	});
</script>

<section
	class="hero"
	id="overture"
	data-chapter="overture"
	bind:this={section}
	aria-label="Overture"
>
	<div class="stripes" aria-hidden="true"></div>

	<svg class="watermark" viewBox="0 0 600 600" aria-hidden="true">
		<path d={UPPER_BLADE} fill="currentColor" />
		<path d={LOWER_BLADE} fill="currentColor" />
	</svg>

	<div class="hero-inner">
		<p class="kicker" data-reveal>ggml<b>·</b>org — the Llama brand</p>

		<svg class="mark" class:played viewBox="0 0 600 600" role="img" aria-label="The Llama icon">
			<path class="blade blade-upper" d={UPPER_BLADE} fill="currentColor" />
			<path class="blade blade-lower" d={LOWER_BLADE} fill="currentColor" />
		</svg>

		<h1 data-reveal>One mark.<br />Two typefaces.<br />Five grounds.</h1>

		<p class="lede" data-reveal>
			Everything Llama is built from — the icon, the lockups, the type, the colours — scrolling past
			in the real files, drawn the way the brand book draws them.
		</p>
	</div>

	<div class="cue" aria-hidden="true">
		<span>Scroll</span>
		<i></i>
	</div>
</section>

<style>
	.hero {
		position: relative;
		display: grid;
		place-items: center;
		min-height: 100vh;
		padding: 12vh 24px;
		overflow: clip;
		text-align: center;
	}

	/* the 60° of the mark, echoed as hairlines across the ground, drifting as the hero leaves */
	.stripes {
		position: absolute;
		inset: -20% -10%;
		background: repeating-linear-gradient(
			120deg,
			transparent 0 160px,
			color-mix(in oklab, var(--brand-light) 5%, transparent) 160px 161px
		);
		pointer-events: none;
	}

	.watermark {
		position: absolute;
		right: -12vmin;
		bottom: -18vmin;
		width: 64vmin;
		color: color-mix(in oklab, var(--brand-light) 4%, transparent);
		pointer-events: none;
	}

	.hero-inner {
		position: relative;
		display: grid;
		justify-items: center;
		gap: 28px;
		max-width: 900px;
	}

	.mark {
		width: clamp(140px, 24vmin, 240px);
		color: var(--brand-light);
	}

	.cue {
		position: absolute;
		bottom: 28px;
		left: 50%;
		display: grid;
		justify-items: center;
		gap: 10px;
		translate: -50% 0;
		color: var(--muted);
		font: 500 11px var(--mono);
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}

	.cue i {
		display: block;
		width: 1px;
		height: 56px;
		background: currentColor;
	}
</style>
