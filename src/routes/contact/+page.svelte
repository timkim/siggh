<script lang="ts">
	import InquiryForm from '#lib/components/InquiryForm.svelte';
	import Meta from '#lib/components/Meta.svelte';
	import { site } from '#lib/content.ts';

	import { page } from '$app/state';

	let { form } = $props();
	let product = $state(page.url.searchParams.get('product') ?? '');
</script>

<Meta
	title="Contact {site.name}"
	description="Tell SIG Global what you want made. Our U.S. team replies within 1 to 2 business days."
	path="/contact"
/>

<InquiryForm heading="h1" result={form} bind:product />
