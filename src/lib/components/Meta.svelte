<script lang="ts">
	import { site } from '#lib/content.ts';

	let { title, description, path }: { title: string; description: string; path: string } = $props();
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="{site.url}{path}" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="{site.url}{path}" />
</svelte:head>
