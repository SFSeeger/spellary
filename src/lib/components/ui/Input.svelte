<script lang="ts">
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
		class: className,
		...rest
	}: Props = $props();

	let errors = $derived([error ?? []].flat().filter(Boolean));
</script>

<div class="space-y-1.5">
	<label for={id} class="block text-sm font-semibold text-ink">{label}</label>
	<input
		{...rest}
		{id}
		{type}
		bind:value
		aria-invalid={errors.length ? 'true' : undefined}
		aria-describedby={[hint ? id + '-hint' : undefined, errors.length ? id + '-error' : undefined]
			.filter(Boolean)
			.join(' ') || undefined}
		class={[
			'block min-h-12 w-full rounded-lg border border-border-strong bg-parchment px-3.5 py-3 text-sm text-ink transition-colors placeholder:text-muted focus:border-plum focus:outline-none focus-visible:ring-2 focus-visible:ring-plum/25 enabled:hover:border-plum disabled:cursor-not-allowed disabled:bg-control-disabled disabled:text-control-disabled-text disabled:placeholder:text-muted aria-invalid:border-danger aria-invalid:focus:border-danger aria-invalid:focus-visible:ring-danger/25 motion-reduce:transition-none',
			className
		]}
	/>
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
