<script lang="ts">
	import Banner from '#lib/components/ui/Banner.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Dialog from '#lib/components/ui/Dialog.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Tabs from '#lib/components/ui/Tabs.svelte';
	import Toast from '#lib/components/ui/Toast.svelte';

	let email = $state('');
	let dialogOpen = $state(false);
	let toastVisible = $state(true);
	let activeBookmark = $state('map-tab');
	let activeAuthTab = $state('sign-in-tab');

	const authTabs = [
		{ id: 'sign-in-tab', label: 'Sign in', panelId: 'auth-panel' },
		{ id: 'register-tab', label: 'Create account', panelId: 'auth-panel' }
	];

	const bookmarks = [
		{ id: 'map-tab', numeral: 'III', label: 'Map', panelId: 'bookmark-panel' },
		{ id: 'players-tab', numeral: 'II', label: 'Players', panelId: 'bookmark-panel' },
		{ id: 'notes-tab', numeral: 'I', label: 'Notes', panelId: 'bookmark-panel' }
	];
</script>

<svelte:head>
	<title>Components | Spellary</title>
</svelte:head>

<main class="mx-auto max-w-5xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
	<header class="space-y-2">
		<p class="text-sm font-semibold text-muted">Design system</p>
		<h1 class="text-4xl">Components</h1>
	</header>

	<section aria-labelledby="buttons-heading" class="space-y-4">
		<h2 id="buttons-heading" class="text-2xl">Buttons</h2>
		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
			<div class="space-y-2">
				<p class="text-sm font-semibold text-muted">Primary</p>
				<Button class="w-full">Sign in</Button>
			</div>
			<div class="space-y-2">
				<p class="text-sm font-semibold text-muted">Secondary</p>
				<Button class="w-full" variant="secondary">Continue with Google</Button>
			</div>
			<div class="space-y-2">
				<p class="text-sm font-semibold text-muted">Loading</p>
				<Button class="w-full" loading>Saving</Button>
			</div>
			<div class="space-y-2">
				<p class="text-sm font-semibold text-muted">Disabled</p>
				<Button class="w-full" disabled>Join</Button>
			</div>
		</div>
	</section>

	<section aria-labelledby="inputs-heading" class="space-y-4">
		<h2 id="inputs-heading" class="text-2xl">Inputs</h2>
		<div class="grid gap-6 md:grid-cols-2">
			<Input
				id="email"
				label="Email"
				type="email"
				autocomplete="email"
				placeholder="you@example.com"
				bind:value={email}
			/>
			<Input
				id="email-error"
				label="Email with error"
				type="email"
				value="not-an-email"
				error="Enter a valid email address."
			/>
			<Input
				id="password-errors"
				label="Password with several errors"
				type="password"
				error={['Use at least 8 characters.', 'Include a number.']}
			/>
			<Input
				id="password"
				label="Password"
				type="password"
				autocomplete="current-password"
				placeholder="Enter your password"
			/>
			<Input id="email-disabled" label="Disabled" value="player@example.com" disabled />
		</div>
	</section>

	<section aria-labelledby="cards-heading" class="space-y-4">
		<h2 id="cards-heading" class="text-2xl">Cards</h2>
		<Card class="max-w-xl">
			<p class="text-sm font-semibold text-muted">Room</p>
			<h3 class="mt-2 text-2xl">The Ashen March</h3>
			<p class="mt-2 text-sm text-muted">A shared space for your next session.</p>
			<Button class="mt-4">Open room</Button>
		</Card>
	</section>

	<section aria-labelledby="banners-heading" class="space-y-4">
		<h2 id="banners-heading" class="text-2xl">Banners</h2>
		<div class="grid gap-4 md:grid-cols-2">
			<Banner variant="info" title="Invite link ready">
				Share it with your group to invite them to the room.
			</Banner>
			<Banner variant="success" title="Changes saved">Your room details have been updated.</Banner>
			<Banner variant="error" title="Couldn’t save changes">
				Your edits are still here. Try again.
			</Banner>
		</div>
	</section>

	<section aria-labelledby="dialog-heading" class="space-y-4">
		<h2 id="dialog-heading" class="text-2xl">Dialog</h2>
		<Button onclick={() => (dialogOpen = true)}>Open dialog</Button>
		<Dialog
			id="remove-token-dialog"
			eyebrow="REMOVE TOKEN"
			title="Remove Mara Reed?"
			bind:open={dialogOpen}
		>
			This removes the token from this map. Mara’s character sheet and initiative entry stay in the
			campaign.
			{#snippet actions()}
				<Button variant="secondary" size="sm" onclick={() => (dialogOpen = false)}>Cancel</Button>
				<Button size="sm" onclick={() => (dialogOpen = false)}>Remove token</Button>
			{/snippet}
		</Dialog>
	</section>

	<section aria-labelledby="toast-heading" class="space-y-4">
		<h2 id="toast-heading" class="text-2xl">Toast</h2>
		<Button onclick={() => (toastVisible = true)}>Show toast</Button>
		{#if toastVisible}
			<Toast
				eyebrow="PRIVATE MESSAGE"
				title="Question sent to the DM."
				dismissLabel="Done"
				onDismiss={() => (toastVisible = false)}
			/>
		{/if}
	</section>

	<section aria-labelledby="underline-tabs-heading" class="space-y-4">
		<h2 id="underline-tabs-heading" class="text-2xl">Underlined tabs</h2>
		<div class="max-w-sm space-y-4">
			<Tabs tabs={authTabs} bind:value={activeAuthTab} label="Account" variant="underline" />
			<div id="auth-panel" role="tabpanel" aria-labelledby={activeAuthTab} tabindex="0">
				<p class="text-sm text-muted">
					{activeAuthTab === 'sign-in-tab' ? 'Sign in form' : 'Create account form'}
				</p>
			</div>
		</div>
	</section>

	<section aria-labelledby="tabs-heading" class="space-y-4">
		<h2 id="tabs-heading" class="text-2xl">Ribbon bookmarks</h2>
		<Tabs tabs={bookmarks} bind:value={activeBookmark} label="Map sections" />
		<div
			id="bookmark-panel"
			role="tabpanel"
			aria-labelledby={activeBookmark}
			tabindex="0"
			class="max-w-lg rounded-card border border-border bg-surface p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
		>
			{#if activeBookmark === 'map-tab'}
				<h3 class="text-xl">Map</h3>
				<p class="mt-2 text-sm text-muted">The active chapter map and its markers.</p>
			{:else if activeBookmark === 'players-tab'}
				<h3 class="text-xl">Players</h3>
				<p class="mt-2 text-sm text-muted">The characters currently in this campaign.</p>
			{:else}
				<h3 class="text-xl">Notes</h3>
				<p class="mt-2 text-sm text-muted">Notes for the current chapter.</p>
			{/if}
		</div>
	</section>
</main>
