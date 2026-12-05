<script lang="ts">
	// The type: one statement set word by word as it enters, the sizes BRAND.md prescribes rendered at their
	// real proportions, and a command line in Llama Mono — the only place mono carries running text.
	const statement = ['Runs', 'on', 'your', 'computer,', 'even', 'offline.'];
	const rows = [
		{
			role: 'Display',
			spec: '3.2u · Bold · -0.035em',
			cls: 'display',
			text: '4.6 GB. Fits in 8 GB.'
		},
		{
			role: 'Headline',
			spec: '2u · Bold · -0.02em',
			cls: 'headline',
			text: 'Your conversations stay with you.'
		},
		{
			role: 'Body',
			spec: '0.62u · Regular · 1.4',
			cls: 'body',
			text: 'Open models on the hardware people already have, within reach of anyone.'
		},
		{ role: 'Label', spec: '0.54u · Mono Medium · +0.12em', cls: 'label', text: 'LLAMA.APP' }
	];
</script>

<section class="type on-light" id="type" data-chapter="type" aria-label="The type">
	<header>
		<p class="kicker" data-reveal>Type — Llama Sans &amp; Llama Mono</p>
		<h2 class="statement" aria-label={statement.join(' ')}>
			{#each statement as word, i}
				<span
					class="word"
					data-reveal
					class:r2={i > 0}
					class:r3={i > 1}
					class:r4={i > 2}
					class:r5={i > 3}>{word}&nbsp;</span
				>
			{/each}
		</h2>
		<p class="lede" data-reveal>
			Sans for everything people read — one variable font, weights 400 to 700, optical sizes the
			browser picks from the size it is set at. Mono only for what is code or data.
		</p>
	</header>

	<div class="rows">
		{#each rows as row, i}
			<div class="row" data-reveal class:r2={i > 0} class:r3={i > 1}>
				<div class="meta">
					<span class="role">{row.role}</span>
					<span class="spec">{row.spec}</span>
				</div>
				<p class={row.cls}>{row.text}</p>
			</div>
		{/each}
	</div>

	<div class="terminal" data-reveal>
		<p class="cmd">
			<span class="prompt">$</span> llama-server -m Qwen3-4B-Q4_K_M.gguf --jinja<i class="caret"
			></i>
		</p>
		<p class="out">model loaded · listening on 127.0.0.1:8080 · offline ready</p>
	</div>
</section>

<style>
	.type {
		display: grid;
		gap: clamp(48px, 9vh, 110px);
		padding: clamp(80px, 15vh, 180px) clamp(24px, 6vw, 96px);
	}

	header {
		display: grid;
		justify-items: start;
		gap: 24px;
		max-width: 1000px;
	}

	.statement {
		max-width: 14em;
	}

	.word {
		display: inline-block;
	}

	.rows {
		display: grid;
		gap: 0;
		max-width: 1000px;
		border-top: 1px solid var(--hairline);
	}

	.row {
		display: grid;
		grid-template-columns: 220px minmax(0, 1fr);
		align-items: baseline;
		gap: 24px;
		padding: clamp(20px, 3.5vh, 36px) 0;
		border-bottom: 1px solid var(--hairline);
	}

	.meta {
		display: grid;
		gap: 4px;
	}

	.role {
		font: 500 12px var(--mono);
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.spec {
		color: var(--muted);
		font: 400 12px var(--mono);
	}

	.row p {
		margin: 0;
	}

	.row .display {
		font-size: clamp(34px, 5vw, 64px);
		font-weight: 700;
		letter-spacing: -0.035em;
		line-height: 0.92;
	}

	.row .headline {
		font-size: clamp(24px, 3.2vw, 40px);
		font-weight: 700;
		letter-spacing: -0.02em;
		line-height: 0.98;
	}

	.row .body {
		max-width: 30em;
		font-size: 17px;
		line-height: 1.4;
	}

	.row .label {
		font: 500 13px var(--mono);
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--muted);
	}

	.terminal {
		display: grid;
		gap: 10px;
		max-width: 1000px;
		padding: clamp(24px, 4vw, 44px);
		border-radius: 12px;
		background: var(--brand-ink);
		color: var(--brand-light);
		font-family: var(--mono);
	}

	.cmd {
		margin: 0;
		font-size: clamp(14px, 1.6vw, 19px);
		overflow-wrap: anywhere;
	}

	.prompt {
		color: var(--art-cinder);
	}

	.caret {
		display: inline-block;
		width: 0.55em;
		height: 1.1em;
		margin-left: 2px;
		vertical-align: text-bottom;
		background: var(--brand-light);
	}

	.out {
		margin: 0;
		color: color-mix(in oklab, var(--brand-light) 55%, transparent);
		font-size: clamp(12px, 1.3vw, 15px);
	}

	@media (width < 760px) {
		.row {
			grid-template-columns: 1fr;
			gap: 10px;
		}
	}
</style>
