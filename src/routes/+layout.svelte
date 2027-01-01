<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import { getTitle } from '#lib/utils/get_title.ts';
	import type { LayoutProps } from './$types';
	import { resolve } from '$app/paths';
	import Button from '#lib/components/button.svelte';
	import { authClient } from '#lib/auth-client.ts';
	import { refreshAll } from '$app/navigation';

	let { children, data }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{getTitle()}</title>
</svelte:head>

<div class="min-h-screen bg-brand-background">
	<nav class="mb-2 flex justify-end">
		{#if data.user}
			<Button
				onclick={async () => {
					await authClient.signOut();
					await refreshAll();
				}}
			>
				Logout
			</Button>
		{:else}
			<a href={resolve('/auth/(guest)/login')} class="btn btn-primary"> Login </a>
		{/if}
	</nav>
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		{@render children()}
	</div>
</div>
