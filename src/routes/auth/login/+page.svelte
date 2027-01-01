<script lang="ts">
	import { LOGIN_EMAIL_AND_PASSWORD_ENABLED } from '$app/env/public';
	import { authClient } from '#lib/auth-client.ts';
	import { resolve } from '$app/paths';
	import AuthLayout from '#lib/components/auth/auth_layout.svelte';
	import SocialLogin from '#lib/components/auth/social_login.svelte';
	import { FormState } from '#lib/form/form_state.svelte.ts';
	import { loginValidationSchema } from '#lib/validation/auth.ts';
	import PasswordInput from '#lib/components/form/password_input.svelte';
	import Input from '#lib/components/form/input.svelte';
	import FormButton from '#lib/components/form/form_button.svelte';

	const formState = new FormState({
		schema: loginValidationSchema
	});

	const handleSignInEmail = async (event: SubmitEvent) => {
		event.preventDefault();
		await formState.submit(async ({ email, password }) => {
			const res = await authClient.signIn.email({
				email,
				password,
				callbackURL: resolve('/')
			});
			if (res.error) {
				return { formErrors: [res.error.message ?? 'Login failed'] };
			}
		});
	};
</script>

<AuthLayout title="Sign In">
	{#if LOGIN_EMAIL_AND_PASSWORD_ENABLED}
		<form onsubmit={handleSignInEmail}>
			{#if formState.formErrors.length > 0}
				<div class="my-4 rounded-md bg-red-500 p-2 text-white">
					<ul>
						{#each formState.formErrors as err (err)}
							<li>{err}</li>
						{/each}
					</ul>
				</div>
			{/if}

			<Input form={formState} name="email" label="Email" />

			<PasswordInput form={formState} name="password" />

			<FormButton form={formState} text="Login" submitText="Logging in" class="w-full" />
		</form>
	{/if}

	<SocialLogin leadingSpacer={LOGIN_EMAIL_AND_PASSWORD_ENABLED} />

	{#snippet footer()}
		Don't have an Account? <a href={resolve('/auth/sign-up')} class="font-bold">
			Register for free
		</a>
	{/snippet}
</AuthLayout>
