<script lang="ts">
	import type { Snippet } from 'svelte';
	import BookCard from '../layout/book_card.svelte';
	import { TentTree } from '@lucide/svelte';

	interface Props {
		title: string;
		children: Snippet;
		footer?: Snippet;
	}

	const { title, footer, children }: Props = $props();
</script>

<BookCard>
	<div class="grid grid-cols-1 gap-8 md:grid-cols-2">
		<div class="rounded-lg bg-brand-background-secondary p-8">
			<h1 class="text-2xl font-bold">{title}</h1>

			{@render children()}

			{#if footer}
				<p class="mt-4 w-full text-center">
					{@render footer()}
				</p>
			{/if}
		</div>

		<!-- Right side -->
		<div class="hidden h-full w-full items-center justify-center md:flex">
			<TentTree class="aspect-square h-auto w-1/2" />
		</div>
	</div>
</BookCard>
