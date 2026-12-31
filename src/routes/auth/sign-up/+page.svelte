<script lang="ts">
	import { LOGIN_EMAIL_AND_PASSWORD_ENABLED } from '$app/env/public';
	import { authClient } from '#lib/auth-client.ts';
	import Button from '#lib/components/button.svelte';
	import PasswordInput from '#lib/components/form/password_input.svelte';
	import Input from '#lib/components/form/input.svelte';
	import * as v from 'valibot';
	import AuthLayout from '#lib/components/auth/auth_layout.svelte';
	import { resolve } from '$app/paths';
	import SocialLogin from '#lib/components/auth/social_login.svelte';
	import { signupValidationSchema } from '#lib/validation/auth.ts';

	interface User {
		email: string;
		username: string;
		name: string;
		password: string;
		password2: string;
	}

	let user = $state<User>({
		email: '',
		username: '',
		name: '',
		password: '',
		password2: ''
	});

	let error = $state<Array<string>>([]);
	let pending = $state(false);

	const handleSignUpEmail = async (event: SubmitEvent) => {
		event.preventDefault();
		const parseResult = v.safeParse(signupValidationSchema, user);
		if (!parseResult.success) {
			error = parseResult.issues.map((i) => i.message);
			return;
		}

		pending = true;
		const result = await authClient.signUp.email({
			email: user.email,
			name: user.name,
			username: user.username,
			password: user.password,
			callbackURL: '/'
		});
		pending = false;

		if (result.error) {
			error = [result.error.message ?? 'An unknown error occurred during sign-up.'];
		}
	};
</script>

<AuthLayout title="Create Account">
	{#if LOGIN_EMAIL_AND_PASSWORD_ENABLED}
		<form onsubmit={handleSignUpEmail}>
			<Input type="email" name="email" label="Email" bind:value={user.email} required />
			<Input type="text" name="username" label="Display Name" bind:value={user.username} required />
			<Input type="text" name="name" label="Full Name" bind:value={user.name} required />

			<PasswordInput bind:value={user.password} name="password" required />
			<PasswordInput
				bind:value={user.password2}
				label="Confirm Password"
				name="password2"
				required
			/>
			<ul class="list-disc text-red-400">
				{#each error as err (err)}
					<li>{err}</li>
				{/each}
			</ul>

			<Button type="submit" loading={pending} class="mb-4 w-full">Create Account</Button>
		</form>
	{/if}

	<SocialLogin leadingSpacer={LOGIN_EMAIL_AND_PASSWORD_ENABLED} />

	{#snippet footer()}
		Already have an Account? <a class="font-bold" href={resolve('/auth/login')}>Sign In</a>
	{/snippet}
</AuthLayout>
