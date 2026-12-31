<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	export interface Props extends HTMLInputAttributes {
		value: string;
		name: string;
		label?: string;
		errors?: Array<string>;
		/** Rendered inside the input field, on the left (e.g. an icon). */
		leading?: Snippet;
		/** Rendered inside the input field, on the right (e.g. an action button). */
		trailing?: Snippet;
		/** Rendered below the input field (e.g. hints or errors). */
		children?: Snippet;
	}

	let {
		value = $bindable(),
		name,
		id = `id-${name}`,
		label,
		errors,
		leading,
		trailing,
		children,
		class: className,
		...props
	}: Props = $props();
</script>

<div class="mb-2">
	<label for={id}>
		{label ?? name}
		{#if props.required}
			<span class="text-red-500">*</span>
		{/if}
	</label>
	<div class="relative">
		{#if leading}
			<div class="absolute inset-y-0 left-2 flex items-center">
				{@render leading()}
			</div>
		{/if}
		<input
			bind:value
			{id}
			{name}
			{...props}
			class={[
				'w-full rounded-md border-gray-300',
				leading && 'pl-10',
				trailing && 'pr-12',
				className
			]}
		/>
		{#if trailing}
			<div class="absolute inset-y-0 right-2 flex items-center">
				{@render trailing()}
			</div>
		{/if}
	</div>
	<ul class="inset-x-0 list-disc">
		{#each errors as error (error)}
			<li class="text-red-500">{error}</li>
		{/each}
	</ul>

	{#if children}
		{@render children()}
	{/if}
</div>
