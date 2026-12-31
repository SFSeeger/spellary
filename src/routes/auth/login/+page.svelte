<script lang="ts">
	import { LOGIN_EMAIL_AND_PASSWORD_ENABLED } from '$app/env/public';
	import { authClient } from '#lib/auth-client.ts';
	import Button from '#lib/components/button.svelte';
	import PasswordInput from '#lib/components/form/password_input.svelte';
	import Input from '#lib/components/form/input.svelte';
	import { resolve } from '$app/paths';
	import AuthLayout from '#lib/components/auth/auth_layout.svelte';
	import SocialLogin from '#lib/components/auth/social_login.svelte';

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

<AuthLayout title="Sign In">
	{#if LOGIN_EMAIL_AND_PASSWORD_ENABLED}
		<form onsubmit={handleSignInEmail}>
			<Input type="email" id="email" name="email" label="Email" bind:value={email} required />

			<PasswordInput bind:value={password} name="password" required />

			<ul class="list-disc text-red-400">
				{#each error as err (err)}
					<li>{err}</li>
				{/each}
			</ul>

			<Button type="submit" loading={pending} class="mb-4 w-full">Login</Button>
		</form>
	{/if}

	<SocialLogin leadingSpacer={LOGIN_EMAIL_AND_PASSWORD_ENABLED} />

	{#snippet footer()}
		Don't have an Account? <a href={resolve('/auth/sign-up')} class="font-bold">
			Register for free
		</a>
	{/snippet}
</AuthLayout>
