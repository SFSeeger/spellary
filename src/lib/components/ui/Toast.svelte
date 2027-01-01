<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { messageRole, type MessageVariant } from './message-variants';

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
		'w-full max-w-60 rounded-control border border-border bg-surface p-3.5 text-ink shadow-[0_4px_8px_#33241733]',
		className
	]}
>
	<div class="flex flex-col gap-[9px]">
		{#if eyebrow}
			<p class="text-[10px] leading-[15px] font-semibold tracking-[1px] text-plum uppercase">
				{eyebrow}
			</p>
		{/if}
		<p class="text-[13px] leading-[18px] font-semibold">{title}</p>
		{#if children}
			<div class="text-[13px] leading-[18px]">{@render children()}</div>
		{/if}
		{#if onDismiss}
			<button
				type="button"
				class="min-h-11 w-full rounded-control border border-border bg-surface px-3 py-[7px] text-xs leading-[17px] font-semibold text-plum transition-colors hover:bg-parchment focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum motion-reduce:transition-none"
				onclick={() => onDismiss?.()}
			>
				{dismissLabel}
			</button>
		{/if}
	</div>
</div>
