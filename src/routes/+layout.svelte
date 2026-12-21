<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import { getTitle } from '#lib/utils/get_title.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{getTitle()}</title>
</svelte:head>

{@render children()}
