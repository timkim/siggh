<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { site } from '#lib/content.ts';

	let { children } = $props();
	const year = new Date().getFullYear();

	const links = [
		{ href: '/#make', label: 'What we make' },
		{ href: '/#process', label: 'How it works' },
		{ href: '/#where', label: 'Where we build' }
	];
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<a
	href="#main"
	class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-4 focus:font-bold"
	>Skip to content</a
>

<header class="sticky top-0 z-40 bg-white">
	<div class="wrap flex h-18 items-center justify-between gap-6">
		<a href="/" class="shrink-0"
			><img src="/sig-logo.svg" alt="{site.name} home" width="96" height="44" /></a
		>
		<nav aria-label="Main" class="ml-auto hidden gap-8 font-semibold md:flex">
			{#each links as link (link.href)}
				<a href={link.href} class="underline-offset-8 hover:underline">{link.label}</a>
			{/each}
		</nav>
		<a href="/contact" class="btn min-h-11 px-5">Start a project</a>
	</div>
</header>

<main id="main">{@render children()}</main>

<footer class="bg-ink text-white">
	<div class="wrap flex flex-col gap-8 py-12 sm:flex-row sm:items-end sm:justify-between">
		<div>
			<p class="text-xl font-extrabold">{site.name}</p>
			<p class="mt-1 text-white/75">The U.S. team of Shanghai Industries Group</p>
			<a href="mailto:{site.email}" class="mt-4 inline-block py-2 font-semibold underline underline-offset-4"
				>{site.email}</a
			>
		</div>
		<p class="text-sm text-white/75">© {year} {site.legalName}</p>
	</div>
</footer>
