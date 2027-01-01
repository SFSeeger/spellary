<script lang="ts">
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
		'inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-plum px-4 text-[15px] leading-[normal] font-semibold text-surface transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum enabled:hover:bg-plum/90 disabled:cursor-not-allowed disabled:bg-control-disabled disabled:text-control-disabled-text motion-reduce:transition-none',
		loading && 'disabled:cursor-wait disabled:bg-plum disabled:text-surface',
		className
	]}
>
	{#if loading}
		<span
			class="size-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-none"
			aria-hidden="true"
		></span>
	{/if}
	{@render children?.()}
</button>
