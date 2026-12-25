<script lang="ts">
	import { enhance } from '$app/forms';
	import { fromAction } from 'svelte/attachments';
	import { products, site } from '#lib/content.ts';
	import { HONEYPOT, type InquiryErrors, type InquiryValues } from '#lib/inquiry.ts';
	import Piece from './Piece.svelte';

	type Result = {
		sent?: boolean;
		sendFailed?: boolean;
		errors?: InquiryErrors;
		values?: InquiryValues;
	} | null;

	let {
		heading = 'h2',
		result = null,
		product = $bindable('')
	}: { heading?: 'h1' | 'h2'; result?: Result; product?: string } = $props();

	let latest = $state<Result>(null);
	let sending = $state(false);
	let formElement = $state<HTMLFormElement>();
	let sentHeading = $state<HTMLElement>();

	const outcome = $derived(latest ?? result);
	const errors = $derived(outcome?.errors ?? {});
	const values = $derived(outcome?.values);
	const selected = $derived(product || values?.product || '');

	export function focusFirstField() {
		formElement?.querySelector<HTMLInputElement>('[name=message]')?.focus({ preventScroll: true });
	}

	const submit: Parameters<typeof enhance>[1] = () => {
		sending = true;
		return async ({ result }) => {
			sending = false;
			latest =
				result.type === 'success' || result.type === 'failure'
					? ((result.data ?? null) as Result)
					: { sendFailed: true, errors: {} };
		};
	};

	$effect(() => {
		if (outcome?.sent) sentHeading?.focus();
		else if (outcome?.errors)
			formElement?.querySelector<HTMLElement>('[aria-invalid=true], [role=alert]')?.focus();
	});
</script>

{#snippet field(
	name: 'name' | 'email' | 'company' | 'material' | 'quantity',
	label: string,
	attrs: Record<string, unknown> = {}
)}
	<div>
		<label for={name} class="form-label">{label}</label>
		<input
			id={name}
			{name}
			class="form-input"
			value={values?.[name] ?? ''}
			aria-invalid={errors[name] ? 'true' : undefined}
			aria-describedby={errors[name] ? `${name}-error` : undefined}
			{...attrs}
		/>
		{#if errors[name]}<p id="{name}-error" class="form-error">{errors[name]}</p>{/if}
	</div>
{/snippet}

<section id="quote" class="on-color bg-sun">
	<div class="wrap grid gap-10 py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-24">
		<div>
			<svelte:element this={heading} class="text-4xl sm:text-5xl">Tell us what you want made</svelte:element>
			<p class="mt-5 max-w-md text-lg">
				Our U.S. team reads every inquiry and replies within 1 to 2 business days.
			</p>
			<p class="mt-4 text-lg">
				Prefer email?
				<a href="mailto:{site.email}" class="font-bold underline underline-offset-4">{site.email}</a>
			</p>
		</div>

		{#if outcome?.sent}
			<div class="self-start rounded-md bg-white p-6 sm:p-10">
				<h3 bind:this={sentHeading} tabindex="-1" class="text-2xl font-extrabold outline-none">
					Inquiry sent
				</h3>
				<p class="mt-3 max-w-prose text-lg">
					It’s in our inbox. We’ll reply to the email address you gave us within 1 to 2 business days.
				</p>
			</div>
		{:else}
			<form
				bind:this={formElement}
				method="POST"
				action="/contact"
				class="grid gap-7 rounded-md bg-white p-5 sm:p-10"
				{@attach fromAction(enhance, () => submit)}
			>
				<fieldset>
					<legend class="form-label">What are you making?</legend>
					<div class="mt-1 grid grid-cols-2 gap-2 sm:grid-cols-4">
						{#each products as { id, name } (id)}
							<label class="form-choice">
								<input
									type="radio"
									name="product"
									value={id}
									class="sr-only"
									checked={selected === id}
									onchange={() => (product = id)}
								/>
								<Piece {id} class="w-9 shrink-0 sm:w-11" />
								<span>{name}</span>
							</label>
						{/each}
					</div>
				</fieldset>

				<div>
					<label for="message" class="form-label">Describe your project</label>
					<textarea
						id="message"
						name="message"
						rows="4"
						required
						maxlength="5000"
						class="form-input"
						value={values?.message ?? ''}
						aria-invalid={errors.message ? 'true' : undefined}
						aria-describedby={errors.message ? 'message-error' : undefined}
					></textarea>
					{#if errors.message}<p id="message-error" class="form-error">{errors.message}</p>{/if}
				</div>

				<div class="grid gap-7 sm:grid-cols-2">
					{@render field('name', 'Your name', { required: true, autocomplete: 'name' })}
					{@render field('email', 'Email', { required: true, type: 'email', autocomplete: 'email' })}
					{@render field('company', 'Company (optional)', { autocomplete: 'organization' })}
				</div>

				<details open={Boolean(values?.material || values?.quantity || values?.drawings)}>
					<summary class="cursor-pointer py-2 font-bold underline-offset-4 hover:underline"
						>Add details for a faster quote</summary
					>
					<div class="mt-4 grid gap-7 sm:grid-cols-2">
						{@render field('material', 'Main material')}
						{@render field('quantity', 'Estimated annual quantity')}
						<fieldset>
							<legend class="form-label">Are your drawings or specs finished?</legend>
							<div class="flex gap-6">
								{#each [['yes', 'Yes'], ['no', 'Not yet']] as [value, label] (value)}
									<label class="flex min-h-11 items-center gap-2">
										<input
											type="radio"
											name="drawings"
											{value}
											checked={values?.drawings === value}
											class="size-5 accent-black"
										/>
										{label}
									</label>
								{/each}
							</div>
						</fieldset>
					</div>
				</details>

				<div hidden>
					<label>Leave this empty <input name={HONEYPOT} tabindex="-1" autocomplete="off" /></label>
				</div>

				{#if outcome?.sendFailed}
					<p role="alert" tabindex="-1" class="form-error text-base">
						Your inquiry wasn’t sent. Try again, or email it to
						<a href="mailto:{site.email}" class="underline">{site.email}</a>.
					</p>
				{/if}

				<div class="flex flex-wrap items-center gap-x-6 gap-y-3">
					<button class="btn min-h-13 px-8 text-lg" disabled={sending}>
						{sending ? 'Sending…' : 'Send inquiry'}
					</button>
					<p class="text-sm">We only use your details to answer your inquiry.</p>
				</div>
			</form>
		{/if}
	</div>
</section>
