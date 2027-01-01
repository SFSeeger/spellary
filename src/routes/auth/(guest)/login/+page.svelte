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
	import FormErrors from '#lib/components/form/form_errors.svelte';
	import { page } from '$app/state';
	import { getSafeRedirect, redirectTo, withRedirect } from '#lib/utils/redirect.ts';

	const formState = new FormState({
		schema: loginValidationSchema
	});

	const redirectURL = getSafeRedirect(page.url);

	const handleSignInEmail = async (event: SubmitEvent) => {
		event.preventDefault();
		const result = await formState.submit(async ({ email, password }) => {
			const res = await authClient.signIn.email({
				email,
				password
			});
			if (res.error) {
				return { formErrors: [res.error.message ?? 'Login failed'] };
			}
		});
		if (result) {
			await redirectTo(redirectURL, true);
		}
	};
</script>

<AuthLayout title="Sign In">
	{#if LOGIN_EMAIL_AND_PASSWORD_ENABLED}
		<form onsubmit={handleSignInEmail}>
			<FormErrors form={formState} />

			<Input form={formState} name="email" label="Email" />

			<PasswordInput form={formState} name="password" />
			<p class="mb-2 w-full text-right">
				<a href={resolve('/auth/(guest)/password-reset')}>Forgot Password?</a>
			</p>

			<FormButton form={formState} text="Login" submitText="Logging in" class="w-full" />
		</form>
	{/if}

	<SocialLogin leadingSpacer={LOGIN_EMAIL_AND_PASSWORD_ENABLED} {redirectURL} />

	{#snippet footer()}
		Don't have an Account?
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
		<a href={withRedirect(resolve('/auth/(guest)/sign-up'), redirectURL)} class="font-bold">
			Register for free
		</a>
	{/snippet}
</AuthLayout>
