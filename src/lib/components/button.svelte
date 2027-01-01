<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';
	import { LoaderCircle } from '@lucide/svelte';

	interface Props extends HTMLButtonAttributes {
		variant?: 'primary' | 'secondary' | 'ghost';
		children?: Snippet;
		loading?: boolean;
	}

	const { children, variant = 'primary', loading, ...props }: Props = $props();
</script>

<button {...props} class="btn btn-{variant} {props.class}" disabled={loading || props.disabled}>
	{#if loading}
		<LoaderCircle class="mr-2 size-4 animate-spin" />
	{/if}
	{#if children}
		{@render children()}
	{/if}
</button>
