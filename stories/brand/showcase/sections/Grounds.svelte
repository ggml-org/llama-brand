<script lang="ts">
	// The five grounds, stacked: each one sticks at the top of the viewport and the next slides over it, so the
	// page flips through them like cards. Every ground shows the lockup it is allowed to carry, its token in
	// mono, and what BRAND.md says it is for. The cinder strip closes the stack: the one accent, never a ground.
	import llamaLight from '../../../../logo/svg/lockup/llama/logo-llama-light.svg';
	import llamaDark from '../../../../logo/svg/lockup/llama/logo-llama-dark.svg';
	import cppDark from '../../../../logo/svg/lockup/llama-cpp/logo-llama-cpp-dark.svg';

	const grounds = [
		{
			name: 'Light',
			role: 'The default',
			token: '#FAFAFA',
			bg: 'var(--brand-light)',
			ink: 'var(--brand-ink)',
			lockup: llamaLight,
			alt: 'The Llama lockup in dark ink'
		},
		{
			name: 'Dark',
			role: 'The developer side, the engine',
			token: '#111111',
			bg: 'var(--brand-ink)',
			ink: 'var(--brand-light)',
			lockup: cppDark,
			alt: 'The llama.cpp lockup in light ink'
		},
		{
			name: 'Sand',
			role: 'A warm, quiet piece',
			token: 'sand-50',
			bg: 'var(--sand-50)',
			ink: 'var(--sand-900)',
			lockup: llamaLight,
			alt: 'The Llama lockup in dark ink'
		},
		{
			name: 'Day sky',
			role: "llama.app's hero, the product",
			token: 'gradient-day-sky',
			bg: 'var(--gradient-day-sky)',
			ink: 'var(--brand-ink)',
			lockup: llamaLight,
			alt: 'The Llama lockup in dark ink'
		},
		{
			name: 'Night sky',
			role: 'The product at night',
			token: 'gradient-night-sky',
			bg: 'var(--gradient-night-sky)',
			ink: 'var(--brand-light)',
			lockup: llamaDark,
			alt: 'The Llama lockup in light ink'
		}
	];
</script>

<div class="grounds" id="grounds" data-chapter="grounds" aria-label="The grounds">
	{#each grounds as ground, i}
		<section
			class="ground"
			style:background={ground.bg}
			style:--ink={ground.ink}
			style:--muted={'color-mix(in oklab, ' + ground.ink + ' 62%, transparent)'}
			style:--hairline={'color-mix(in oklab, ' + ground.ink + ' 16%, transparent)'}
			aria-label={ground.name}
		>
			<div class="inner">
				<div class="text">
					<p class="kicker" data-reveal>
						Ground {String(i + 1).padStart(2, '0')} <b>·</b>
						{ground.token}
					</p>
					<h2 data-reveal class="r2">{ground.name}</h2>
					<p class="lede r3" data-reveal>{ground.role}.</p>
				</div>
				<figure data-reveal class="r2">
					<img src={ground.lockup} alt={ground.alt} />
				</figure>
			</div>
		</section>
	{/each}

	<section class="cinder" aria-label="Cinder, the accent">
		<div class="inner">
			<p class="kicker" data-reveal>The accent <b>·</b> art-cinder</p>
			<h2 data-reveal class="r2">.cpp</h2>
			<p class="lede r3" data-reveal>
				One accent, cinder: one thing per piece — the figure that matters, a tag, the
				<b>.cpp</b> of the logotype. Never a ground. And never red: red is the UI's danger colour only.
			</p>
		</div>
	</section>
</div>

<style>
	.grounds {
		position: relative;
	}

	/* each ground sticks and the next slides over it: the stack is the animation */
	.ground,
	.cinder {
		position: sticky;
		top: 0;
		display: grid;
		align-items: center;
		min-height: 100vh;
		padding: 0 clamp(24px, 6vw, 96px);
		color: var(--ink);
	}

	.inner {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		align-items: center;
		gap: clamp(32px, 6vw, 96px);
		width: 100%;
		max-width: 1280px;
		margin: 0 auto;
	}

	.text {
		display: grid;
		justify-items: start;
		gap: 18px;
	}

	figure {
		margin: 0;
	}

	figure img {
		width: 100%;
		max-width: 520px;
		height: auto;
	}

	/* the cinder strip: the accent as a ground would be — except it never is one, so it is the one place
	   the page lets cinder fill the screen */
	.cinder {
		min-height: 70vh;
		background: var(--art-cinder);
		--ink: var(--brand-ink);
		--muted: color-mix(in oklab, var(--brand-ink) 70%, transparent);
		--hairline: color-mix(in oklab, var(--brand-ink) 18%, transparent);
	}

	.cinder h2 {
		font-family: var(--mono);
		letter-spacing: -0.02em;
	}

	.cinder .lede b {
		font-weight: 700;
	}

	@media (width < 860px) {
		.inner {
			grid-template-columns: 1fr;
			gap: 28px;
		}

		figure img {
			max-width: 100%;
		}
	}
</style>
