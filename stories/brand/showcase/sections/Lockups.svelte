<script lang="ts">
	// The lockups, in the real files: each on the grounds it is allowed on, plus the live typed versions —
	// U+E002 straight before the name, the way BRAND.md types them.
	import llamaLight from '../../../../logo/svg/lockup/llama/logo-llama-light.svg';
	import llamaDark from '../../../../logo/svg/lockup/llama/logo-llama-dark.svg';
	import cppLight from '../../../../logo/svg/lockup/llama-cpp/logo-llama-cpp-light.svg';
	import cppDark from '../../../../logo/svg/lockup/llama-cpp/logo-llama-cpp-dark.svg';

	const tiles = [
		{
			src: llamaLight,
			alt: 'The Llama lockup, dark ink',
			ground: 'light',
			note: 'Llama · on Light'
		},
		{ src: llamaDark, alt: 'The Llama lockup, light ink', ground: 'dark', note: 'Llama · on Dark' },
		{
			src: cppLight,
			alt: 'The llama.cpp lockup, dark ink',
			ground: 'light',
			note: 'llama.cpp · on Light'
		},
		{
			src: cppDark,
			alt: 'The llama.cpp lockup, light ink',
			ground: 'dark',
			note: 'llama.cpp · on Dark'
		}
	];
</script>

<section class="lockups on-light" id="lockups" data-chapter="lockups" aria-label="The lockups">
	<header>
		<p class="kicker" data-reveal>Lockups</p>
		<h2 data-reveal>Typed, or drawn.</h2>
		<p class="lede" data-reveal>
			Two lockups: Llama, the app, in Llama Sans; llama.cpp, the engine, in Llama Mono with
			<b>.cpp</b> in cinder. Both share the one icon. Never redrawn, never stretched, never recoloured
			beyond ink and light.
		</p>
	</header>

	<div class="tiles">
		{#each tiles as tile, i}
			<figure
				class="tile {tile.ground}"
				data-reveal
				class:r2={i === 1}
				class:r3={i === 2}
				class:r4={i === 3}
			>
				<img src={tile.src} alt={tile.alt} />
				<figcaption>{tile.note}</figcaption>
			</figure>
		{/each}
	</div>

	<div class="typed" data-reveal>
		<p class="kicker">Live, in the fonts themselves</p>
		<p class="line sans">&#xE002;Llama</p>
		<p class="line mono">&#xE002;llama<span class="cpp">.cpp</span></p>
		<p class="hint">
			U+E002 straight before the name — the icon is a glyph, and the gap after it is part of the
			glyph. llama.cpp is set at 90% so its icon matches Llama's.
		</p>
	</div>
</section>

<style>
	.lockups {
		display: grid;
		gap: clamp(40px, 7vh, 88px);
		padding: clamp(72px, 14vh, 160px) clamp(24px, 6vw, 96px);
	}

	header {
		display: grid;
		justify-items: start;
		gap: 20px;
		max-width: 900px;
	}

	header .lede b {
		color: var(--art-cinder);
		font-weight: 600;
	}

	.tiles {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: clamp(16px, 2.5vw, 32px);
	}

	.tile {
		display: grid;
		gap: 14px;
		margin: 0;
		padding: clamp(28px, 4vw, 56px) clamp(24px, 4vw, 48px);
		border: 1px solid var(--hairline);
		border-radius: 12px;
		transition: translate 0.4s cubic-bezier(0.2, 0.6, 0.2, 1);
	}

	.tile:hover {
		translate: 0 -4px;
	}

	.tile.light {
		background: var(--brand-light);
	}

	.tile.dark {
		background: var(--brand-ink);
		border-color: color-mix(in oklab, var(--brand-light) 14%, transparent);
	}

	.tile img {
		width: 100%;
		height: clamp(48px, 8vw, 96px);
		object-fit: contain;
		object-position: left center;
	}

	.tile figcaption {
		color: var(--muted);
		font: 500 11px var(--mono);
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.typed {
		display: grid;
		justify-items: start;
		gap: 18px;
		padding-top: clamp(24px, 4vh, 48px);
		border-top: 1px solid var(--hairline);
	}

	.line {
		margin: 0;
		font-weight: 700;
		line-height: 1;
		letter-spacing: -0.02em;
	}

	.line.sans {
		font-family: var(--sans);
		font-size: clamp(40px, 7vw, 96px);
	}

	.line.mono {
		font-family: var(--mono);
		font-size: clamp(36px, 6.3vw, 86px); /* 90% of the Llama line, so the two icons match */
	}

	.line .cpp {
		color: var(--art-cinder);
	}

	.hint {
		max-width: 46em;
		margin: 0;
		color: var(--muted);
		font-size: 14px;
		line-height: 1.5;
	}

	@media (width < 760px) {
		.tiles {
			grid-template-columns: 1fr;
		}
	}
</style>
