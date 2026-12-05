<script lang="ts">
	// The mark, constructed: a 320vh section pinned to the viewport while its blueprint draws itself in phases —
	// the shared edge first (in cinder, the one line that matters), then the other two edges, the split, the two
	// 120° corners — as four notes explain what is being drawn. The geometry is the icon's own: a 600 × 600
	// drawing, the blades meeting at y = 392 on one 60° line, corners radiused on equal circles.
	//
	// With scroll timelines the phases ride the section's named view timeline (its `contain` range runs exactly
	// across the pin); without them lib/motion.ts fills --p and the same phases play from it.

	const UPPER_BLADE =
		'M240 392H0L199.602 46.0254C216.032 17.5463 246.411 3.25756e-05 279.29 0H466.154L240 392Z';
	const LOWER_BLADE =
		'M600 392L504.249 558L504.137 557.929C487.252 584.069 458.193 600 426.864 600H120L240 392H600Z';

	// the grid behind the drawing, one line per hundred units
	const grid = [100, 200, 300, 400, 500].map((v) => `M${v} 0V600M0 ${v}H600`).join('');

	const notes = [
		{
			n: '01',
			title: 'Two blades.',
			body: 'The icon is two strokes of one width, cut at 60° from the vertical — the same angle in the 600-unit drawing and in the 16-pixel favicon.'
		},
		{
			n: '02',
			title: 'One shared edge.',
			body: 'Both blades meet on a single line, drawn here in cinder. Break that line and the L stops being an L.'
		},
		{
			n: '03',
			title: 'Rounded, not softened.',
			body: 'The two outer corners are cut at 120° and radiused on equal circles, so the mark keeps its angle where it matters.'
		},
		{
			n: '04',
			title: 'An L that stays an L.',
			body: 'At any size the empty centre reads as an L — the L of Llama, and of llama.cpp.'
		}
	];
</script>

<section
	class="mark-section on-light"
	id="mark"
	data-chapter="mark"
	data-progress
	aria-label="The mark, constructed"
>
	<div class="mark-pin">
		<div class="blueprint">
			<p class="kicker">The mark — construction</p>

			<svg
				viewBox="-80 -80 760 760"
				role="img"
				aria-label="The icon drawn over its construction lines"
			>
				<!-- the grid and the drawing's frame -->
				<path class="grid" d="{grid}M0 0H600V600H0Z" />

				<!-- the split, where the blades meet -->
				<path class="bp bp-split" pathLength="1" d="M-20 392H620" />

				<!-- the three edges, extended past the drawing: the shared one first, in cinder -->
				<path class="bp bp-shared" pathLength="1" d="M500.8 -60L85.4 660" />
				<path class="bp bp-upper" pathLength="1" d="M-60 496L260.8 -60" />
				<path class="bp bp-lower" pathLength="1" d="M660 288.1L445.1 660" />

				<!-- the blades themselves, filling in last -->
				<path class="bp-blade" d={UPPER_BLADE} fill="currentColor" />
				<path class="bp-blade" d={LOWER_BLADE} fill="currentColor" />

				<!-- the two 120° corners and the circles they are radiused on, drawn over the blades so the
				     annotation stays visible once the mark has filled -->
				<circle class="bp bp-corner" pathLength="1" cx="279.29" cy="91.82" r="91.82" />
				<circle class="bp bp-corner" pathLength="1" cx="426.86" cy="508.02" r="91.98" />

				<!-- the numbers, in cinder where they mark the one thing that matters -->
				<text class="bp-label lab" x="318" y="282">60°</text>
				<text class="bp-label lab hot" x="279.29" y="228" text-anchor="middle">120°</text>
				<text class="bp-label lab" x="614" y="378" text-anchor="end">392</text>
				<text class="bp-label lab" x="300" y="648" text-anchor="middle">600</text>
			</svg>
		</div>

		<ol class="notes">
			{#each notes as note, i}
				<li class="cb cb{i + 1}">
					<span class="n">{note.n}</span>
					<h3>{note.title}</h3>
					<p>{note.body}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	/* tall enough to pin: the view timeline's contain range runs exactly across the pin */
	.mark-section {
		height: 320vh;
	}

	.mark-pin {
		position: sticky;
		top: 0;
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
		align-items: center;
		gap: clamp(32px, 6vw, 96px);
		height: 100vh;
		padding: 0 clamp(24px, 6vw, 96px);
	}

	.blueprint {
		display: grid;
		gap: 20px;
		justify-items: start;
	}

	.blueprint svg {
		width: 100%;
		max-height: 74vh;
		color: var(--ink);
	}

	.grid {
		fill: none;
		stroke: var(--hairline);
		stroke-width: 1;
	}

	.bp {
		fill: none;
		stroke: color-mix(in oklab, var(--brand-ink) 38%, transparent);
		stroke-width: 2;
	}

	/* the shared edge is the one line the mark cannot do without: cinder, and a touch heavier */
	.bp-shared {
		stroke: var(--art-cinder);
		stroke-width: 2.5;
	}

	.bp-corner {
		stroke-dasharray: 1;
		stroke: color-mix(in oklab, var(--art-cinder) 55%, transparent);
		stroke-width: 1.5;
	}

	.bp-blade {
		opacity: 1;
	}

	.lab {
		font: 500 26px var(--mono);
		fill: color-mix(in oklab, var(--brand-ink) 55%, transparent);
	}

	/* the 120° sits over a filled blade once the mark fills, so it reads in cinder on either ground */
	.lab.hot {
		fill: var(--art-cinder);
	}

	/* the notes: one per phase, each settling as its line is drawn */
	.notes {
		display: grid;
		gap: clamp(20px, 3.5vh, 44px);
		margin: 0;
		padding: 0;
		list-style: none;
		counter-reset: note;
	}

	.notes li {
		display: grid;
		gap: 6px;
		max-width: 34em;
	}

	.notes .n {
		color: var(--art-cinder);
		font: 500 12px var(--mono);
		letter-spacing: 0.12em;
	}

	.notes h3 {
		margin: 0;
		font-size: clamp(20px, 2.2vw, 30px);
		font-weight: 700;
		letter-spacing: -0.02em;
		line-height: 1.1;
	}

	.notes p {
		margin: 0;
		color: var(--muted);
		font-size: clamp(14px, 1.3vw, 17px);
		line-height: 1.5;
	}

	/* the phases, off the pin's own timeline */
	@supports (animation-timeline: view()) {
		.cb {
			animation: note-in linear both;
			animation-timeline: --mark;
		}
		.cb1 {
			animation-range: contain 4% contain 16%;
		}
		.cb2 {
			animation-range: contain 20% contain 32%;
		}
		.cb3 {
			animation-range: contain 38% contain 50%;
		}
		.cb4 {
			animation-range: contain 54% contain 66%;
		}
	}

	@keyframes note-in {
		from {
			opacity: 0;
			translate: 0 24px;
		}
	}

	@supports not (animation-timeline: view()) {
		.cb {
			opacity: 0;
			translate: 0 24px;
			transition:
				opacity 0.6s,
				translate 0.6s;
		}
		.cb1 {
			opacity: clamp(0, var(--p, 0) * 8, 1);
			translate: 0 calc((1 - clamp(0, var(--p, 0) * 8, 1)) * 24px);
		}
		.cb2 {
			opacity: clamp(0, (var(--p, 0) - 0.2) * 8, 1);
			translate: 0 calc((1 - clamp(0, (var(--p, 0) - 0.2) * 8, 1)) * 24px);
		}
		.cb3 {
			opacity: clamp(0, (var(--p, 0) - 0.38) * 8, 1);
			translate: 0 calc((1 - clamp(0, (var(--p, 0) - 0.38) * 8, 1)) * 24px);
		}
		.cb4 {
			opacity: clamp(0, (var(--p, 0) - 0.54) * 8, 1);
			translate: 0 calc((1 - clamp(0, (var(--p, 0) - 0.54) * 8, 1)) * 24px);
		}
	}

	@media (width < 860px) {
		.mark-pin {
			grid-template-columns: 1fr;
			grid-template-rows: auto 1fr;
			align-items: start;
			gap: 20px;
			padding-top: 8vh;
		}

		.blueprint svg {
			max-height: 42vh;
		}

		.notes {
			gap: 14px;
			overflow: hidden;
		}

		.notes p {
			font-size: 13px;
		}
	}
</style>
