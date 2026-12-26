<script lang="ts">
	import InquiryForm from '#lib/components/InquiryForm.svelte';
	import Meta from '#lib/components/Meta.svelte';
	import Punchboard from '#lib/components/Punchboard.svelte';
	import {
		factoryPhotos,
		logoGroups,
		places,
		productPhotos,
		products,
		site,
		steps,
		strengths,
		testimonials,
		type ProductId
	} from '#lib/content.ts';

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
			<p class="text-2xl text-balance">{site.tagline}</p>
			<p class="lg:self-end lg:text-right">Pick a piece to start your project.</p>
		</div>
		<Punchboard picked={product} onpick={pick} />
	</div>
</section>

<picture>
	<source
		media="(max-width: 640px)"
		srcset="/photos/printing-press-small.webp"
		width="1000"
		height="735"
	/>
	<img
		src="/photos/printing-press.webp"
		alt="Large offset printing press on the green floor of a print factory"
		width="2400"
		height="1200"
		class="h-auto max-h-[42rem] w-full bg-neutral-200 object-cover"
	/>
</picture>

<section id="make" class="wrap py-16 lg:py-24">
	<h2 class="text-4xl sm:text-5xl">What we make</h2>
	<ul class="mt-10 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-12">
		{#each productPhotos as { file, alt, caption, width, height, class: span } (file)}
			<li class="{span} sm:max-lg:first:col-span-2">
				<figure>
					<img
						src="/photos/{file}"
						{alt}
						{width}
						{height}
						class="h-64 w-full bg-neutral-200 rounded-md object-cover sm:h-72 lg:h-80"
					/>
					<figcaption class="mt-2.5 font-semibold">{caption}</figcaption>
				</figure>
			</li>
		{/each}
	</ul>
	<dl class="mt-14 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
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
	<h3 class="mt-16 text-2xl font-extrabold sm:text-3xl" style="font-stretch: 118%">
		What we bring to every project
	</h3>
	<dl class="mt-6 grid gap-x-8 lg:grid-cols-5">
		{#each strengths as { name, detail } (name)}
			<div class="grid gap-x-8 gap-y-1.5 border-t-2 border-black py-5 sm:max-lg:grid-cols-2 lg:content-start">
				<dt class="text-xl leading-tight font-bold">{name}</dt>
				<dd class="text-neutral-700">{detail}</dd>
			</div>
		{/each}
	</dl>
</section>

<section id="where" class="bg-black text-white">
	<div class="wrap grid gap-10 py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-24">
		<div>
			<h2 class="text-4xl sm:text-5xl">An extension of your own team in Asia</h2>
			<p class="mt-5 max-w-md text-lg text-white/80">
				Our people in Asia and the U.S. work as part of your team, not just as a supplier. SIG Global
				is part of Shanghai Industries Group.
			</p>
		</div>
		<dl class="grid content-start gap-x-12 gap-y-10 sm:grid-cols-2">
			{#each places as { role, names, detail } (role)}
				<div>
					<dt class="text-lg text-white/80">{role}</dt>
					{#each names as name (name)}
						<dd class="mt-3 text-4xl font-extrabold" style="font-stretch: 118%">{name}</dd>
					{/each}
					{#if detail}
						<dd class="mt-3 text-lg text-white/80">{detail}</dd>
					{/if}
				</div>
			{/each}
		</dl>
	</div>
	<ul class="wrap grid gap-x-5 gap-y-8 pb-16 sm:grid-cols-3 lg:pb-24">
		{#each factoryPhotos as { file, alt, caption, width, height } (file)}
			<li>
				<figure>
					<img
						src="/photos/{file}"
						{alt}
						{width}
						{height}
						class="aspect-4/3 w-full bg-neutral-800 rounded-md object-cover"
					/>
					<figcaption class="mt-2.5 font-semibold">{caption}</figcaption>
				</figure>
			</li>
		{/each}
	</ul>
</section>

<section class="wrap pt-16 lg:pt-24">
	<h2 class="text-4xl sm:text-5xl">What our customers say</h2>
	<ul class="mt-10 gap-x-12 sm:columns-2 lg:columns-3">
		{#each testimonials as { quote, name, company } (company)}
			<li class="mb-10 break-inside-avoid border-t-2 border-black pt-5">
				<figure>
					<blockquote class="text-lg text-pretty">“{quote}”</blockquote>
					<figcaption class="mt-4">
						<span class="font-bold">{company}</span>
						<span class="block text-neutral-700">{name}</span>
					</figcaption>
				</figure>
			</li>
		{/each}
	</ul>
</section>

<section class="wrap py-16 lg:py-24">
	<h2 class="text-4xl sm:text-5xl">Certifications and programs</h2>
	<div class="mt-10 grid gap-x-8 gap-y-10 lg:grid-cols-5">
		{#each logoGroups as { title, span, columns, logos } (title)}
			<div class={span}>
				<h3 class="text-xl font-bold">{title}</h3>
				<ul
					class="mt-4 grid gap-px overflow-hidden rounded-md border border-neutral-300 bg-neutral-300 {columns}"
				>
					{#each logos as { file, name, width, height } (file)}
						<li class="flex h-28 items-center justify-center bg-white px-3 sm:h-32">
							<img src="/logos/{file}" alt={name} {width} {height} class="h-auto max-w-full" />
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>

<InquiryForm bind:this={form} bind:product />
