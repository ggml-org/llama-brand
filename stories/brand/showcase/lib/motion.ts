// The showcase's scroll wiring. With CSS scroll-driven timelines (Chromium, Safari 26+) the page animates
// itself and this module only tracks which chapter is on screen for the dots. Without them — Firefox today —
// it also plays the fallback: an IntersectionObserver settles [data-reveal] elements once, and a rAF-throttled
// scroll pass fills --p (0..1 across the pin) on [data-progress] sections and --read for the progress hairline.

const supportsScrollTimelines =
	typeof CSS !== 'undefined' && CSS.supports('animation-timeline: view()');

export function initScrollShowcase(root: HTMLElement, onChapter: (id: string) => void): () => void {
	// the active chapter: whichever section covers the middle of the viewport
	const pio = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) onChapter((entry.target as HTMLElement).dataset.chapter ?? '');
			}
		},
		{ rootMargin: '-45% 0px -45% 0px' }
	);
	for (const section of root.querySelectorAll<HTMLElement>('[data-chapter]')) pio.observe(section);

	if (supportsScrollTimelines) return () => pio.disconnect();

	// the fallback reveals: observed once, settled once, never un-settled — the page does not play backwards
	const io = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					(entry.target as HTMLElement).dataset.inview = '';
					io.unobserve(entry.target);
				}
			}
		},
		{ rootMargin: '0px 0px -12% 0px', threshold: 0.05 }
	);
	for (const el of root.querySelectorAll<HTMLElement>('[data-reveal]')) io.observe(el);

	const progressSections = Array.from(root.querySelectorAll<HTMLElement>('[data-progress]'));
	let frame = 0;

	const update = () => {
		frame = 0;
		const vh = window.innerHeight;
		const doc = document.documentElement;

		// the reading progress: how far the page has been scrolled, 0..1
		const scrollable = doc.scrollHeight - vh;
		root.style.setProperty(
			'--read',
			String(scrollable > 0 ? Math.min(1, doc.scrollTop / scrollable) : 0)
		);

		for (const section of progressSections) {
			const rect = section.getBoundingClientRect();
			// a pinned section: 0 when its top reaches the viewport top, 1 when the pin lets go
			const p = -rect.top / Math.max(1, rect.height - vh);
			section.style.setProperty('--p', String(Math.min(1, Math.max(0, p))));
		}
	};

	const onScroll = () => {
		if (!frame) frame = requestAnimationFrame(update);
	};

	update();
	window.addEventListener('scroll', onScroll, { passive: true });
	window.addEventListener('resize', onScroll, { passive: true });

	return () => {
		pio.disconnect();
		io.disconnect();
		window.removeEventListener('scroll', onScroll);
		window.removeEventListener('resize', onScroll);
		if (frame) cancelAnimationFrame(frame);
	};
}
