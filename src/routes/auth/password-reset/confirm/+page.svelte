<script lang="ts">
	import AuthLayout from '#lib/components/auth/auth_layout.svelte';
	import { FormState } from '#lib/form/form_state.svelte.ts';
	import { passwordResetSchema } from '#lib/validation/auth.ts';
	import { authClient } from '#lib/auth-client.ts';
	import FormButton from '#lib/components/form/form_button.svelte';
	import PasswordInput from '#lib/components/form/password_input.svelte';
	import { page } from '$app/state';
	import FormErrors from '#lib/components/form/form_errors.svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	const token = page.url.searchParams.get('token');
	const error = page.url.searchParams.get('error');

	const formState = new FormState({
		schema: passwordResetSchema
	});

	const handleSubmit = async (event: Event) => {
		event.preventDefault();
		if (!token) {
			formState.setError('Invalid password reset token. Please request a new password reset link.');
			return;
		}
		const res = await formState.submit(async ({ password }) => {
			const changeRes = await authClient.resetPassword({
				//@ts-expect-error The `resetPassword` method is not typed correctly in the auth client, but it does exist and works as expected.
				password: password,
				token
			});
			if (changeRes.error) {
				return { formErrors: ['Failed to reset password. Please try again.'] };
			}
		});
		if (res) {
			await goto(resolve('/auth/login'));
		}
	};
</script>

<AuthLayout title="Reset Password">
	<form onsubmit={handleSubmit}>
		<FormErrors form={formState} />
		{#if error || !token}
			<p class="mb-2 text-sm text-red-500">
				Invalid password reset token. Please request a new password reset link.
			</p>
		{/if}

		<PasswordInput form={formState} name="password" label="New Password" />
		<PasswordInput form={formState} name="password2" label="Confirm Password" />

		<FormButton form={formState} text="Reset Password" submitText="Resetting Password" />
	</form>
</AuthLayout>
