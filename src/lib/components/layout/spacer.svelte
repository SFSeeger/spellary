<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children?: Snippet;
	}

	const { children }: Props = $props();
</script>

<div class="divider">
	{@render children?.()}
</div>

<style lang="postcss">
	@import 'tailwindcss';

	/* Source DaisyUI (https://raw.githubusercontent.com/saadeghi/daisyui/refs/heads/master/packages/daisyui/src/components/divider.css) */
	.divider {
		@apply flex h-4 flex-row items-center self-stretch whitespace-nowrap;
		margin: var(--divider-m, 1rem 0);
		--divider-color: color-mix(in oklab, var(--color-brand-primary) 10%, transparent);

		&:before,
		&:after {
			content: '';
			@apply h-0.5 w-full grow;
			background-color: var(--divider-color);
		}

		@media print, (forced-colors: active) {
			&:before,
			&:after {
				border: 1px solid;
			}
		}

		&:not(:empty) {
			@apply gap-4;
		}
	}
</style>
