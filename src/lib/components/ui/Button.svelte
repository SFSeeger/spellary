<script lang="ts">
	import LoaderCircle from '@lucide/svelte/icons/loader-circle';
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	interface Props extends HTMLButtonAttributes {
		children?: Snippet;
		loading?: boolean;
		variant?: 'primary' | 'secondary';
		size?: 'md' | 'sm';
	}

	let {
		children,
		class: className,
		type = 'button',
		disabled = false,
		loading = false,
		variant = 'primary',
		size = 'md',
		...rest
	}: Props = $props();
</script>

<button
	{...rest}
	{type}
	disabled={disabled || loading}
	aria-busy={loading || undefined}
	class={[
		'inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum disabled:cursor-not-allowed disabled:bg-control-disabled disabled:text-control-disabled-text motion-reduce:transition-none',
		size === 'md'
			? 'rounded-lg px-4 leading-[normal]'
			: 'min-w-11 rounded-control px-2.5 py-2 text-xs leading-4.25',
		size === 'md' &&
			(variant === 'primary' ? 'min-h-12 text-[0.9375rem]' : 'min-h-10 text-[0.8125rem]'),
		size === 'sm' && 'min-h-11 font-semibold',
		size === 'md' && (variant === 'primary' ? 'font-semibold' : 'font-medium'),
		variant === 'primary'
			? 'bg-plum text-surface enabled:hover:bg-plum/90'
			: 'border border-border bg-parchment text-ink enabled:hover:border-plum',
		loading && 'disabled:cursor-wait',
		loading &&
			(variant === 'primary'
				? 'disabled:bg-plum disabled:text-surface'
				: 'disabled:bg-parchment disabled:text-ink'),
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
