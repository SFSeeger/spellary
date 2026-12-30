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
	import * as v from 'valibot';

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

	let error = $state<string | null>(null);
	let pending = $state(false);

	const passwordRules = v.pipe(
		v.string(),
		v.trim(),
		v.minLength(8, 'Password must be at least 8 characters long'),
		v.regex(/[A-Z]/, 'Password must contain at least one uppercase letter'),
		v.regex(/[a-z]/, 'Password must contain at least one lowercase letter'),
		v.regex(/[0-9]/, 'Password must contain at least one number')
	);
	const validationSchema = v.pipe(
		v.object({
			email: v.pipe(v.string(), v.email(), v.trim()),
			username: v.pipe(v.string(), v.trim(), v.minLength(3)),
			name: v.pipe(v.string(), v.trim(), v.minLength(3)),
			password: passwordRules,
			password2: v.string()
		}),
		v.forward(
			v.partialCheck(
				[['password'], ['password2']],
				({ password, password2 }) => password === password2,
				'Passwords do not match'
			),
			['password2']
		)
	);

	const handleSignUpEmail = async (event: SubmitEvent) => {
		event.preventDefault();
		const parseResult = v.safeParse(validationSchema, user);
		if (!parseResult.success) {
			error = parseResult.issues.map((i) => i.message).join(', ');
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
			error = result.error.message ?? 'An unknown error occurred during sign-up.';
		}
	};
</script>

<BookCard>
	<div class="grid grid-cols-1 gap-8 md:grid-cols-2">
		<div class="rounded-lg bg-brand-background-secondary p-8">
			<h1 class="text-2xl font-bold">Create account</h1>
			{#if LOGIN_EMAIL_AND_PASSWORD_ENABLED}
				<form onsubmit={handleSignUpEmail}>
					<Input type="email" name="email" label="Email" bind:value={user.email} required />
					<Input
						type="text"
						name="username"
						label="Display Name"
						bind:value={user.username}
						required
					/>
					<Input type="text" name="name" label="Full Name" bind:value={user.name} required />

					<PasswordInput bind:value={user.password} name="password" required />
					<PasswordInput
						bind:value={user.password2}
						label="Confirm Password"
						name="password"
						required
					/>

					{#if error}
						<p style="color: red;" role="alert">{error}</p>
					{/if}

					<Button type="submit" loading={pending} class="mb-4 w-full">Create Account</Button>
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
				Already have an Account? <a href={resolve('/login')} class="font-bold">Sign In</a>
			</p>
		</div>

		<!-- Right side -->
		<div class="hidden h-full w-full items-center justify-center md:flex">
			<TentTree class="size-[60%]" />
		</div>
	</div>
</BookCard>
