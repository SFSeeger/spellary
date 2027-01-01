<script lang="ts">
	import AuthLayout from '#lib/components/auth/auth_layout.svelte';
	import * as v from 'valibot';
	import { FormState } from '#lib/form/form_state.svelte.ts';
	import Input from '#lib/components/form/input.svelte';
	import FormButton from '#lib/components/form/form_button.svelte';
	import { authClient } from '#lib/auth-client.ts';
	import { ORIGIN } from '$app/env/public';
	import { resolve } from '$app/paths';
	import { goto } from '$app/navigation';

	const schema = v.object({
		email: v.pipe(v.string(), v.trim(), v.email())
	});

	const formState = new FormState({
		schema
	});

	const handleSubmit = async (event: SubmitEvent) => {
		event.preventDefault();
		const success = await formState.submit(async ({ email }) => {
			const result = await authClient.requestPasswordReset({
				email,
				redirectTo: `${ORIGIN}/auth/password-reset/confirm`
			});

			if (result.error) {
				return {
					formErrors: [
						result.error.message ?? 'Failed to send password reset email. Please try again.'
					]
				};
			}
		});

		if (success) {
			await goto(resolve('/auth/(guest)/password-reset/success'));
		}
	};
</script>

<AuthLayout title="Reset Password">
	<p class="mb-4 text-center text-sm text-gray-600">
		Enter your email address and we will send you a link to reset your password.
	</p>
	<form onsubmit={handleSubmit}>
		<Input form={formState} name="email" label="Email" />
		<FormButton form={formState} text="Send Reset Link" submitText="Sending..." class="w-full" />
	</form>
</AuthLayout>
