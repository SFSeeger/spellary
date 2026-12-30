<script lang="ts">
	import {
		LOGIN_EMAIL_AND_PASSWORD_ENABLED,
		LOGIN_GOOGLE_ENABLED,
		LOGIN_SSO_ENABLED
	} from '$app/env/public';
	import { authClient } from '#lib/auth-client.ts';
	import Button from '#lib/components/button.svelte';
	import BookCard from '#lib/components/layout/book_card.svelte';
	import PasswordInput from '#lib/components/form/password_input.svelte';
	import Input from '#lib/components/form/input.svelte';
	import { TentTree } from '@lucide/svelte';
	import Spacer from '#lib/components/layout/spacer.svelte';
	import { resolve } from '$app/paths';

	let email = $state<string>('');
	let password = $state<string>('');
	let error = $state<string | null>(null);
	let pending = $state(false);

	const handleSignInEmail = async (event: SubmitEvent) => {
		event.preventDefault();
		pending = true;
		error = null;
		const result = await authClient.signIn.email({ email, password, callbackURL: '/' });
		pending = false;
		if (result.error) {
			error = result.error.message ?? 'An unknown error occurred during sign-in.';
		}
	};
</script>

<BookCard>
	<div class="grid grid-cols-1 gap-8 md:grid-cols-2">
		<div class="rounded-lg bg-brand-background-secondary p-8">
			<h1 class="text-2xl font-bold">Sign in</h1>
			{#if LOGIN_EMAIL_AND_PASSWORD_ENABLED}
				<form onsubmit={handleSignInEmail}>
					<Input type="email" id="email" name="email" label="Email" bind:value={email} required />

					<PasswordInput bind:value={password} name="password" required />

					{#if error}
						<p style="color: red;" role="alert">{error}</p>
					{/if}

					<Button type="submit" loading={pending} class="mb-4 w-full">Login</Button>
				</form>
			{/if}

			{#if LOGIN_SSO_ENABLED}
				{#if LOGIN_EMAIL_AND_PASSWORD_ENABLED}
					<Spacer>OR</Spacer>
				{/if}

				<Button
					type="submit"
					class="w-full"
					onclick={async () =>
						await authClient.signIn.social({ provider: 'generic-oauth', callbackURL: '/' })}
				>
					Login with SSO
				</Button>
			{/if}

			{#if LOGIN_GOOGLE_ENABLED}
				{#if LOGIN_EMAIL_AND_PASSWORD_ENABLED || LOGIN_SSO_ENABLED}
					<Spacer>OR</Spacer>
				{/if}

				<Button
					type="submit"
					class="w-full"
					onclick={async () =>
						await authClient.signIn.social({ provider: 'google', callbackURL: '/' })}
				>
					Continue with Google
				</Button>
			{/if}

			<p class="mt-4 w-full text-center">
				Don't have an Account? <a href={resolve('/sign-up')} class="font-bold">Register for free</a>
			</p>
		</div>

		<!-- Right side -->
		<div class="hidden h-full w-full items-center justify-center md:flex">
			<TentTree class="size-[60%]" />
		</div>
	</div>
</BookCard>
