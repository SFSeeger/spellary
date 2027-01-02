<script lang="ts">
	import LoaderCircle from '@lucide/svelte/icons/loader-circle';
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	interface Props extends HTMLButtonAttributes {
		children?: Snippet;
		loading?: boolean;
	}

	let {
		children,
		class: className,
		type = 'button',
		disabled = false,
		loading = false,
		...rest
	}: Props = $props();
</script>

<button
	{...rest}
	{type}
	disabled={disabled || loading}
	aria-busy={loading || undefined}
	class={[
		'inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-plum px-4 text-[0.9375rem] leading-[normal] font-semibold text-surface transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum enabled:hover:bg-plum/90 disabled:cursor-not-allowed disabled:bg-control-disabled disabled:text-control-disabled-text motion-reduce:transition-none',
		loading && 'disabled:cursor-wait disabled:bg-plum disabled:text-surface',
		className
	]}
>
	{#if loading}
		<LoaderCircle
			class="size-4 shrink-0 animate-spin motion-reduce:animate-none"
			aria-hidden="true"
		/>
	{/if}
	{@render children?.()}
</button>
