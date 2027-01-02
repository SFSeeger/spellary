<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { messageRole, messageVariantClasses, type MessageVariant } from './message-variants';

	interface Props extends Omit<
		HTMLAttributes<HTMLDivElement>,
		'role' | 'aria-live' | 'aria-atomic'
	> {
		eyebrow?: string;
		title: string;
		children?: Snippet;
		variant?: MessageVariant;
		dismissLabel?: string;
		onDismiss?: () => void;
	}

	let {
		eyebrow,
		title,
		children,
		variant = 'info',
		dismissLabel = 'Done',
		onDismiss,
		class: className,
		...rest
	}: Props = $props();
</script>

<div
	{...rest}
	role={messageRole(variant)}
	aria-live={variant === 'error' ? 'assertive' : 'polite'}
	aria-atomic="true"
	class={[
		'w-full max-w-60 rounded-control border border-l-4 border-border bg-base-100 p-3.5 text-base-content shadow-[0_0.25rem_0.5rem_#33241733]',
		messageVariantClasses[variant],
		className
	]}
>
	<div class="flex flex-col gap-2.25">
		{#if eyebrow}
			<p
				class="text-[0.625rem] leading-3.75 font-semibold tracking-[0.0625rem] text-primary uppercase"
			>
				{eyebrow}
			</p>
		{/if}
		<p class="text-[0.8125rem] leading-4.5 font-semibold">{title}</p>
		{#if children}
			<div class="text-[0.8125rem] leading-4.5">{@render children()}</div>
		{/if}
		{#if onDismiss}
			<button
				type="button"
				class="min-h-11 w-full rounded-control border border-border bg-base-100 px-3 py-1.75 text-xs leading-4.25 font-semibold text-primary transition-colors hover:bg-base-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
				onclick={() => onDismiss?.()}
			>
				{dismissLabel}
			</button>
		{/if}
	</div>
</div>
