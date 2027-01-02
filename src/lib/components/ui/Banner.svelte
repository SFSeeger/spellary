<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { messageRole, messageVariantClasses, type MessageVariant } from './message-variants';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		children: Snippet;
		title?: string;
		variant?: MessageVariant;
	}

	let { children, title, variant = 'info', class: className, ...rest }: Props = $props();
</script>

<div
	{...rest}
	role={messageRole(variant)}
	class={[
		'rounded-control border border-l-4 border-border bg-base-100 p-4 text-sm text-base-content',
		messageVariantClasses[variant],
		className
	]}
>
	{#if title}
		<p class="font-semibold">{title}</p>
	{/if}
	<div class={title ? 'mt-1' : undefined}>
		{@render children()}
	</div>
</div>
