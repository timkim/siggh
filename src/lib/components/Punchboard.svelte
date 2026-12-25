<!--
	A sheet of die-cut pieces, one per product line. Picking a piece punches it out:
	the hero colour shows through the hole and the inquiry form starts with that product.
-->
<script lang="ts">
	import { products, type ProductId } from '#lib/content.ts';
	import { pieces } from '#lib/pieces.ts';
	import Piece from './Piece.svelte';

	let { picked, onpick }: { picked: string; onpick: (id: ProductId) => void } = $props();
</script>

<ul class="sheet grid grid-cols-2 bg-white sm:grid-cols-4 lg:grid-cols-8">
	{#each products as { id, name } (id)}
		<li>
			<a
				href="/contact?product={id}"
				class="flex h-full flex-col items-center px-2 pt-5 pb-4 text-center text-sm leading-tight font-semibold"
				data-picked={picked === id || undefined}
				onclick={(event) => {
					if (event.metaKey || event.ctrlKey || event.shiftKey) return;
					event.preventDefault();
					onpick(id);
				}}
			>
				<span class="relative block w-22">
					<svg viewBox="0 0 120 120" aria-hidden="true" class="absolute inset-0">
						<path d={pieces[id].cut} fill="var(--color-sig)" />
						<path d={pieces[id].cut} fill="none" stroke="var(--color-sig-deep)" stroke-width="3" />
					</svg>
					<Piece {id} class="piece relative" />
				</span>
				<span class="mt-3">{name}</span>
			</a>
		</li>
	{/each}
</ul>

<style>
	.sheet {
		border-radius: 6px;
		box-shadow:
			0 7px 0 var(--color-chip),
			0 8px 0 var(--color-sig-deep);
	}
	a :global(.piece) {
		transition:
			transform 180ms ease-out,
			opacity 180ms ease-out;
	}
	a:hover :global(.piece),
	a:focus-visible :global(.piece) {
		transform: translate(5px, -9px) rotate(5deg);
	}
	a[data-picked] :global(.piece) {
		transform: translate(24px, -40px) rotate(16deg);
		opacity: 0;
	}
</style>
