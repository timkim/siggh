<script lang="ts">
	import InquiryForm from '#lib/components/InquiryForm.svelte';
	import Meta from '#lib/components/Meta.svelte';
	import Punchboard from '#lib/components/Punchboard.svelte';
	import { logoGroups, places, products, site, steps, type ProductId } from '#lib/content.ts';

	let product = $state('');
	let form = $state<InquiryForm>();

	function pick(id: ProductId) {
		product = id;
		document.getElementById('quote')?.scrollIntoView();
		form?.focusFirstField();
	}
</script>

<Meta
	title="{site.name} | Contract manufacturing for games, toys, furniture and packaging"
	description={site.description}
	path=""
/>

<section class="on-color bg-sig">
	<div class="wrap py-12 lg:pt-14 lg:pb-16">
		<h1 class="text-[clamp(2.5rem,9.2vw,8rem)] text-white">
			<span class="block">Design boldly.</span>
			<span class="block">We’ll build it.</span>
		</h1>
		<div class="mt-6 mb-10 grid gap-x-12 gap-y-4 text-xl font-bold text-white lg:grid-cols-2">
			<p class="max-w-xl">
				We’ve made games, toys, furniture and packaging for North American brands for more than 25
				years.
			</p>
			<p class="lg:self-end lg:text-right">Pick a piece to start your project.</p>
		</div>
		<Punchboard picked={product} onpick={pick} />
	</div>
</section>

<section id="make" class="wrap py-16 lg:py-24">
	<h2 class="text-4xl sm:text-5xl">What we make</h2>
	<dl class="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
		{#each products as { id, name, detail } (id)}
			<div>
				<dt class="text-xl font-bold">{name}</dt>
				<dd class="mt-1.5 text-neutral-700">{detail}</dd>
			</div>
		{/each}
	</dl>
</section>

<section id="process" class="wrap pb-16 lg:pb-24">
	<h2 class="text-4xl sm:text-5xl">How it works</h2>
	<ol class="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
		{#each steps as { title, detail }, i (title)}
			<li>
				<span
					class="flex size-11 items-center justify-center rounded-full bg-black text-lg font-extrabold text-white"
					aria-hidden="true">{i + 1}</span
				>
				<h3 class="mt-4 text-xl font-bold">{title}</h3>
				<p class="mt-1.5 text-neutral-700">{detail}</p>
			</li>
		{/each}
	</ol>
</section>

<section id="where" class="bg-black text-white">
	<div class="wrap grid gap-10 py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-24">
		<div>
			<h2 class="text-4xl sm:text-5xl">Built in Asia, run with you from the U.S.</h2>
			<p class="mt-5 max-w-md text-lg text-white/80">
				SIG USA is the U.S. team of Shanghai Industries Group, a global manufacturing partner.
			</p>
		</div>
		<ul class="grid content-start gap-5">
			{#each places as { name, role } (name)}
				<li class="grid items-baseline gap-x-8 sm:grid-cols-[1fr_1fr]">
					<span class="text-4xl font-extrabold sm:text-5xl" style="font-stretch: 118%">{name}</span>
					<span class="text-lg text-white/80">{role}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<section class="wrap py-16 lg:py-24">
	<h2 class="text-4xl sm:text-5xl">Certifications and programs</h2>
	{#each logoGroups as { title, logos } (title)}
		<h3 class="mt-10 text-xl font-bold">{title}</h3>
		<ul class="mt-5 grid grid-cols-3 items-center gap-x-8 gap-y-8 sm:grid-cols-5 lg:grid-cols-9">
			{#each logos as { file, name } (file)}
				<li>
					<img
						src="/logos/{file}"
						alt={name}
						loading="lazy"
						class="mx-auto h-16 w-full object-contain"
					/>
				</li>
			{/each}
		</ul>
	{/each}
</section>

<InquiryForm bind:this={form} bind:product />
