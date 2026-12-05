<script lang="ts">
	// The brand in the wild: the covers as banners that drift past at two speeds, and the icon on its two
	// grounds. Every file here is the real asset from logo/, served as-is.
	import coverLlamaLight from '../../../../logo/svg/cover/llama/cover-llama-light.svg';
	import coverLlamaDark from '../../../../logo/svg/cover/llama/cover-llama-dark.svg';
	import coverCppLight from '../../../../logo/svg/cover/llama-cpp/cover-llama-cpp-light.svg';
	import coverCppDark from '../../../../logo/svg/cover/llama-cpp/cover-llama-cpp-dark.svg';
	import iconLightBg from '../../../../logo/svg/icon/icon-light-bg.svg';
	import iconDarkBg from '../../../../logo/svg/icon/icon-dark-bg.svg';

	const covers = [
		{ src: coverLlamaLight, note: 'Cover · llama · Light', drift: '5vh' },
		{ src: coverCppDark, note: 'Cover · llama.cpp · Dark', drift: '8vh' },
		{ src: coverLlamaDark, note: 'Cover · llama · Dark', drift: '5vh' },
		{ src: coverCppLight, note: 'Cover · llama.cpp · Light', drift: '8vh' }
	];
</script>

<section class="works on-light" id="works" data-chapter="works" aria-label="The brand in the wild">
	<header>
		<p class="kicker" data-reveal>In the wild</p>
		<h2 data-reveal>The real files.</h2>
		<p class="lede" data-reveal>
			Covers, avatars, app icons and store tiles — every size the brand ships, drawn once in the
			600-unit drawing and rendered from there.
		</p>
	</header>

	<div class="covers">
		{#each covers as cover, i}
			<figure class="cover" style:--drift={cover.drift} data-reveal class:r2={i % 2 === 1}>
				<img src={cover.src} alt={cover.note} loading="lazy" />
				<figcaption>{cover.note}</figcaption>
			</figure>
		{/each}
	</div>

	<div class="icons">
		<figure data-reveal>
			<img src={iconLightBg} alt="The icon on its light ground" />
			<figcaption>icon-light-bg</figcaption>
		</figure>
		<figure data-reveal class="r2">
			<img src={iconDarkBg} alt="The icon on its dark ground" />
			<figcaption>icon-dark-bg</figcaption>
		</figure>
	</div>
</section>

<style>
	.works {
		display: grid;
		gap: clamp(48px, 8vh, 96px);
		padding: clamp(80px, 15vh, 180px) clamp(24px, 6vw, 96px);
		overflow: clip;
	}

	header {
		display: grid;
		justify-items: start;
		gap: 20px;
		max-width: 900px;
	}

	.covers {
		display: grid;
		gap: clamp(28px, 5vh, 64px);
	}

	.cover {
		margin: 0;
		display: grid;
		gap: 12px;
	}

	/* the banners alternate their insets, so the column is not a stack of rectangles */
	.cover:nth-child(even) {
		justify-items: end;
	}

	.cover img {
		width: min(100%, 1080px);
		height: auto;
		border: 1px solid var(--hairline);
		border-radius: 10px;
	}

	.cover:nth-child(even) img {
		width: min(100%, 880px);
	}

	.cover figcaption {
		justify-self: start;
		color: var(--muted);
		font: 500 11px var(--mono);
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.cover:nth-child(even) figcaption {
		justify-self: end;
	}

	.icons {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 220px));
		gap: clamp(20px, 3vw, 40px);
	}

	.icons figure {
		display: grid;
		gap: 12px;
		margin: 0;
	}

	.icons img {
		width: 100%;
		height: auto;
		border-radius: 22%;
	}

	.icons figcaption {
		color: var(--muted);
		font: 500 11px var(--mono);
		letter-spacing: 0.12em;
	}

	@media (width < 760px) {
		.icons {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
