<script lang="ts">
	import { LOGIN_EMAIL_AND_PASSWORD_ENABLED } from '$app/env/public';
	import { authClient } from '#lib/auth-client.ts';
	import AuthLayout from '#lib/components/auth/auth_layout.svelte';
	import { resolve } from '$app/paths';
	import SocialLogin from '#lib/components/auth/social_login.svelte';
	import { signupValidationSchema } from '#lib/validation/auth.ts';
	import { FormState } from '#lib/form/form_state.svelte.ts';
	import Input from '#lib/components/form/input.svelte';
	import PasswordInput from '#lib/components/form/password_input.svelte';
	import FormButton from '#lib/components/form/form_button.svelte';
	import FormErrors from '#lib/components/form/form_errors.svelte';
	import { page } from '$app/state';
	import { getSafeRedirect, redirectTo, withRedirect } from '#lib/utils/redirect.ts';

	const formState = new FormState({
		schema: signupValidationSchema
	});

	const redirectURL = getSafeRedirect(page.url);

	const handleSignUpEmail = async (event: SubmitEvent) => {
		event.preventDefault();
		const success = await formState.submit(async ({ email, name, username, password }) => {
			const result = await authClient.signUp.email({
				email: email,
				name: name,
				username: username,
				password: password
			});

			if (result.error) {
				return { formErrors: [result.error.message ?? 'Sign up failed'] };
			}
		});
		if (success) {
			await redirectTo(redirectURL, true);
		}
	};
</script>

<AuthLayout title="Create Account">
	{#if LOGIN_EMAIL_AND_PASSWORD_ENABLED}
		<form onsubmit={handleSignUpEmail}>
			<FormErrors form={formState} />
			<Input type="email" name="email" label="Email" form={formState} />
			<Input type="text" name="username" label="Username" form={formState} />
			<Input type="text" name="name" label="Full Name" form={formState} />

			<PasswordInput form={formState} name="password" />
			<PasswordInput form={formState} label="Confirm Password" name="password2" />

			<FormButton
				form={formState}
				text="Create Account"
				submitText="Creating Account"
				class="w-full"
			/>
		</form>
	{/if}

	<SocialLogin leadingSpacer={LOGIN_EMAIL_AND_PASSWORD_ENABLED} {redirectURL} />

	{#snippet footer()}
		Already have an Account?
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
		<a class="font-bold" href={withRedirect(resolve('/auth/(guest)/login'), redirectURL)}>
			Sign In
		</a>
	{/snippet}
</AuthLayout>
