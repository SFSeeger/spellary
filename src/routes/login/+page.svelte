<script lang="ts">
	import { LOGIN_EMAIL_AND_PASSWORD_ENABLED, LOGIN_SSO_ENABLED } from '$app/env/public';
	import { signIn, signUp } from '#lib/auth-client.ts';

	let email = $state<string>('');
	let password = $state<string>('');
	let error = $state<string | null>(null);
	let pending = $state(false);

	const handleSignInEmail = async (event: SubmitEvent) => {
		event.preventDefault();
		pending = true;
		error = null;
		const result = await signIn.email({ email, password, callbackURL: '/' });
		if (result.error) {
			error = result.error.message ?? 'An unknown error occurred during sign-in.';
		}
		pending = false;
	};

	const handleSignup = async () => {
		pending = true;
		error = null;
		const result = await signUp.email({
			email,
			name: 'Max Mustermann',
			password,
			callbackURL: '/'
		});
		if (result.error) {
			error = result.error.message ?? 'An unknown error occurred during sign-up.';
		}
		pending = false;
	};
</script>

<div>
	{#if LOGIN_EMAIL_AND_PASSWORD_ENABLED}
		<form onsubmit={handleSignInEmail}>
			<label for="email">Email:</label>
			<input type="email" id="email" name="email" bind:value={email} required />

			<label for="password">Password:</label>
			<input type="password" id="password" name="password" bind:value={password} required />

			{#if error}
				<p style="color: red;" role="alert">{error}</p>
			{/if}
			<button type="submit" disabled={pending}>Login</button>
			<button
				type="button"
				class="rounded-md border-2 border-yellow-300 px-4 py-2 hover:cursor-pointer"
				onclick={handleSignup}
			>
				Sign Up
			</button>
		</form>
	{/if}

	{#if LOGIN_SSO_ENABLED}
		<button
			type="submit"
			onclick={async () => await signIn.social({ provider: 'generic-oauth', callbackURL: '/' })}
		>
			Login with SSO
		</button>
	{/if}
</div>
