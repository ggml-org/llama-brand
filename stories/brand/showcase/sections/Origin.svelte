<script lang="ts">
	// The origin, scrolled: the logo overview's own animation — "llama.cpp" closing in on its ".cpp", the p's
	// turning into +'s, the middle + of "C++" growing into the plus, the L left inside it, the bolt striking, the
	// 30° lean, the grid, the two wheels softening the corners, the fill — driven by the scroll instead of a
	// clock. The chapter is pinned for the whole animation, so the page cannot reach the sections after it
	// until the icon has been drawn.
	//
	// The stage is the Logo Overview's own Blueprint component with its clock taken away (autoplay and controls
	// off); this section only feeds it t and captions the step. The scroll runs to the end of the Fill step —
	// the filled icon — and the next chapter, the construction, picks up from "and this is how it is built".
	//
	// The scroll also snaps to rest: between the stops below the morph is always mid-thought, so when the
	// scrolling stops, the page eases to the nearest one and the banner is never left half-drawn.
	import '../../logo-showcase/lib/styles/logo.css';
	import Blueprint from '../../logo-showcase/lib/components/Blueprint.svelte';
	import { STEP, steps, stepAt } from '../../logo-showcase/lib/origin';
	import { onMount } from 'svelte';

	// the scroll runs to just past the fill, before the blueprint step takes over
	const FILL_END = steps[STEP.Fill].to + 0.1;

	// the stages the scroll may rest on: t values at which the drawing has settled — the wordmark, c++, the
	// grown plus, the L, the lean, the grid, the softened corners and the filled icon
	const STOPS = [0, 1.6, 2.4, 3.85, 5.17, 5.9, 6.9, FILL_END];

	let t = $state(0);
	let section = $state<HTMLElement>();
	let reduced = $state(false);

	onMount(() => {
		reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduced) {
			// no pin, no scroll-driven clock: the finished icon, simply there
			t = FILL_END;
			return;
		}

		let frame = 0;
		let idle = 0;
		const update = () => {
			frame = 0;
			const rect = section!.getBoundingClientRect();
			const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - window.innerHeight)));
			t = p * FILL_END;
		};

		// when the scrolling stops inside the pin, ease to the nearest settled stage; the smooth scroll this
		// starts re-fires onScroll, and the next idle pass finds us there and leaves us be
		const snap = () => {
			idle = 0;
			const el = section!;
			const rect = el.getBoundingClientRect();
			const start = rect.top + window.scrollY;
			const travel = el.offsetHeight - window.innerHeight;
			const y = window.scrollY;
			if (y < start - 2 || y > start + travel + 2) return;

			let best = start;
			let bestD = Infinity;
			for (const s of STOPS) {
				const target = start + (s / FILL_END) * travel;
				const d = Math.abs(y - target);
				if (d < bestD) {
					bestD = d;
					best = target;
				}
			}
			if (bestD > 24) window.scrollTo({ top: best, behavior: 'smooth' });
		};

		// the timer is the fallback; where the browser has scrollend, it fires the moment the scrolling —
		// trackpad momentum included — truly stops, which is a truer "at rest" than any delay
		const hasScrollEnd = 'onscrollend' in window;
		const onScroll = () => {
			if (!frame) frame = requestAnimationFrame(update);
			if (hasScrollEnd) return;
			clearTimeout(idle);
			idle = setTimeout(snap, 220);
		};
		const onScrollEnd = () => snap();

		update();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });
		if (hasScrollEnd) window.addEventListener('scrollend', onScrollEnd);

		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
			if (hasScrollEnd) window.removeEventListener('scrollend', onScrollEnd);
			if (frame) cancelAnimationFrame(frame);
			clearTimeout(idle);
		};
	});

	const step = $derived(stepAt(t));
	const current = $derived(steps[step]);
</script>

<section
	class="origin"
	id="origin"
	data-chapter="origin"
	bind:this={section}
	class:pinned={!reduced}
	aria-label="The origin of the mark"
>
	<div class="pin">
		<div class="stage">
			<Blueprint {t} autoplay={false} controls={false} />
		</div>

		<p class="caption" aria-live="polite">
			{#key current.name}
				<span class="cap"><b>{current.name}.</b> {current.note}</span>
			{/key}
		</p>
	</div>
</section>

<style>
	/* the origin follows the viewer's colour mode: the logo showcase's own tokens, light and dark alike, and the
	   stage card takes the section's ground so the drawing sits on the page rather than on a panel */
	.origin {
		--ink: var(--l-ink);
		--muted: var(--l-muted);
		--hairline: color-mix(in oklab, var(--l-ink) 14%, transparent);
		background: var(--l-bg);
		color: var(--ink);
	}

	/* tall enough that the whole animation gets its scroll: about 67vh of pin travel per second of the
	   original clock, and 50 to 110vh between two of the snap's stops — room enough for each settled
	   stage to be read before the next one pulls the scroll along */
	.origin.pinned {
		height: 600vh;
	}

	.pin {
		display: grid;
		align-content: center;
		gap: clamp(18px, 3vh, 32px);
		height: 100vh;
		padding: 0 clamp(24px, 6vw, 96px);
	}

	.origin.pinned .pin {
		position: sticky;
		top: 0;
	}

	/* the stage card keeps the overview's own framing; the drawing inside keeps its aspect and fits the pin */
	.stage {
		display: grid;
		justify-items: center;
		min-height: 0;
	}

	/* the card's own ground and border step aside: the drawing sits on the section's ground, with no frame */
	.stage :global(.hero) {
		width: fit-content;
		max-width: 100%;
		margin: 0 auto;
		background: var(--l-bg);
		border: 0;
	}

	.stage :global(svg) {
		display: block;
		width: auto;
		max-width: 100%;
		height: min(70vh, 640px);
	}

	/* the caption's box is reserved, not measured: its note runs from one line to two (three on a phone), and
	   the stage must not ride up and down as the steps change underneath it. The em fallbacks are two and
	   three lines at the 1.5 line-height; where lh is known, reserve exactly that many lines. */
	.caption {
		height: 3em;
		height: 2lh;
		display: grid;
		align-content: center;
		justify-self: center;
		max-width: 62ch;
		margin: 0;
		color: var(--muted);
		font-size: clamp(14px, 1.4vw, 17px);
		line-height: 1.5;
		text-align: center;
	}

	@media (width < 760px) {
		.caption {
			height: 4.5em;
			height: 3lh;
		}
	}

	.caption b {
		color: var(--art-cinder);
		font-weight: 600;
	}

	@keyframes caption-in {
		from {
			opacity: 0;
			translate: 0 8px;
		}
	}

	.caption .cap {
		animation: caption-in 0.45s cubic-bezier(0.2, 0.6, 0.2, 1) both;
	}

	@media (prefers-reduced-motion: reduce) {
		.caption .cap {
			animation: none;
		}
	}
</style>
