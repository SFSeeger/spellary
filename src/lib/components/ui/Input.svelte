<script lang="ts">
	import Eye from '@lucide/svelte/icons/eye';
	import EyeOff from '@lucide/svelte/icons/eye-off';
	import type { HTMLInputAttributes } from 'svelte/elements';

	interface Props extends Omit<HTMLInputAttributes, 'value'> {
		id: string;
		label: string;
		value?: string;
		hint?: string;
		error?: string | string[];
	}

	let {
		id,
		label,
		type = 'text',
		value = $bindable(''),
		hint,
		error,
		disabled,
		class: className,
		...rest
	}: Props = $props();

	let passwordVisible = $state(false);
	let isPassword = $derived(type === 'password');
	let errors = $derived([error ?? []].flat().filter(Boolean));
</script>

<div class="space-y-1.5">
	<label for={id} class="block text-sm font-semibold text-ink">{label}</label>
	<div class="relative">
		<input
			{...rest}
			{id}
			type={isPassword && passwordVisible ? 'text' : type}
			{disabled}
			bind:value
			aria-invalid={errors.length ? 'true' : undefined}
			aria-describedby={[hint ? id + '-hint' : undefined, errors.length ? id + '-error' : undefined]
				.filter(Boolean)
				.join(' ') || undefined}
			class={[
				'block min-h-12 w-full rounded-lg border border-border-strong bg-parchment px-3.5 py-3 text-sm text-ink transition-colors placeholder:text-muted focus:border-plum focus:outline-none focus-visible:ring-2 focus-visible:ring-plum/25 enabled:hover:border-plum disabled:cursor-not-allowed disabled:bg-control-disabled disabled:text-control-disabled-text disabled:placeholder:text-muted aria-invalid:border-danger aria-invalid:focus:border-danger aria-invalid:focus-visible:ring-danger/25 motion-reduce:transition-none',
				isPassword && 'pr-12',
				className
			]}
		/>
		{#if isPassword}
			<button
				type="button"
				class="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-lg text-plum focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-plum disabled:cursor-not-allowed disabled:text-control-disabled-text"
				aria-label={passwordVisible ? 'Hide password' : 'Show password'}
				aria-controls={id}
				{disabled}
				onclick={() => (passwordVisible = !passwordVisible)}
			>
				{#if passwordVisible}
					<EyeOff class="size-4.5" aria-hidden="true" />
				{:else}
					<Eye class="size-4.5" aria-hidden="true" />
				{/if}
			</button>
		{/if}
	</div>
	{#if hint}
		<p id={id + '-hint'} class="text-sm text-muted">{hint}</p>
	{/if}
	{#if errors.length}
		<div id={id + '-error'} class="text-sm text-danger" role="alert">
			{#each errors as message, index (index)}
				<p>{message}</p>
			{/each}
		</div>
	{/if}
</div>
