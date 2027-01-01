<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
		hasBookmark?: boolean;
	}

	const { children, hasBookmark = false }: Props = $props();
</script>

<div class="border-band-text relative rounded-lg border-4 bg-white p-4">
	{#if hasBookmark}
		<!-- Todo replace with proper sprite -->
		<div class="absolute top-0 right-4 h-16 w-8 bg-brand-primary"></div>
	{/if}
	{@render children()}
</div>
