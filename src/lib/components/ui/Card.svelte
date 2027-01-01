<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	interface Props extends HTMLAttributes<HTMLElement> {
		children: Snippet;
	}

	let { children, class: className, ...rest }: Props = $props();
</script>

<article {...rest} class={['rounded-card border border-border bg-surface p-6', className]}>
	{@render children()}
</article>
