<script lang="ts">
	import type { ProductId } from '#lib/content.ts';
	import { pieces } from '#lib/pieces.ts';

	let { id, class: className = '' }: { id: ProductId; class?: string } = $props();
	const piece = $derived(pieces[id]);
	// Yellow is too light to carry white details.
	const print = $derived(piece.color === 'var(--color-sun)' ? '#000' : '#fff');
</script>

<svg viewBox="0 0 120 120" aria-hidden="true" class={className}>
	<path d={piece.cut} fill={piece.color} />
	{#if piece.lines}
		<path d={piece.lines} fill="none" stroke={print} stroke-width="2.5" stroke-linecap="round" />
	{/if}
	{#if piece.fills}<path d={piece.fills} fill={print} />{/if}
</svg>
