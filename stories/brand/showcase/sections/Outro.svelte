<script lang="ts">
	// The outro: the statement the brand exists to make, the mark one last time, and where everything comes from.
	const ICON =
		'M600 392L504.249 558L504.137 557.929C487.252 584.069 458.193 600 426.864 600H120L240 392H600Z M240 392H0L199.602 46.0254C216.032 17.5463 246.411 3.25756e-05 279.29 0H466.154L240 392Z';
</script>

<section class="outro" id="outro" data-chapter="outro" aria-label="Outro">
	<svg class="mark" viewBox="0 0 600 600" aria-hidden="true" data-reveal>
		<path d={ICON} fill="currentColor" />
	</svg>

	<h2 data-reveal class="r2">AI that is personal<br />and private.</h2>

	<p class="lede r3" data-reveal>
		The model runs on a device you already own. Your conversations stay on it. It works offline,
		without an account.
	</p>

	<footer data-reveal class="r4">
		<div>
			<span>Brand assets</span>
			<b>CC BY-NC 4.0</b>
		</div>
		<div>
			<span>Sources</span>
			<b
				><a href="https://github.com/ggml-org/llama-brand" target="_blank" rel="noreferrer"
					>github.com/ggml-org/llama-brand</a
				></b
			>
		</div>
		<div>
			<span>Set in</span>
			<b>Llama Sans &amp; Llama Mono</b>
		</div>
	</footer>
</section>

<style>
	.outro {
		display: grid;
		justify-items: center;
		gap: 28px;
		padding: clamp(96px, 18vh, 200px) 24px clamp(64px, 10vh, 120px);
		text-align: center;
	}

	.mark {
		width: 72px;
		color: var(--brand-light);
	}

	footer {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 20px 48px;
		margin-top: clamp(24px, 5vh, 56px);
		padding-top: 28px;
		border-top: 1px solid var(--hairline);
		width: min(100%, 720px);
	}

	footer div {
		display: grid;
		gap: 6px;
	}

	footer span {
		color: var(--muted);
		font: 500 11px var(--mono);
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	footer b {
		font: 400 14px var(--mono);
	}

	footer a {
		color: inherit;
		text-decoration-color: color-mix(in oklab, var(--brand-light) 35%, transparent);
		text-underline-offset: 3px;
	}

	footer a:hover {
		color: var(--art-cinder);
	}
</style>
