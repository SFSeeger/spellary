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
	import { goto } from '$app/navigation';

	const formState = new FormState({
		schema: signupValidationSchema
	});

	const handleSignUpEmail = async (event: SubmitEvent) => {
		event.preventDefault();
		const success = await formState.submit(async ({ email, name, username, password }) => {
			const result = await authClient.signUp.email({
				email: email,
				name: name,
				username: username,
				password: password,
				callbackURL: '/'
			});

			if (result.error) {
				return { formErrors: [result.error.message ?? 'Sign up failed'] };
			}
		});
		if (success) {
			await goto(resolve('/auth/login'));
		}
	};
</script>

<AuthLayout title="Create Account">
	{#if LOGIN_EMAIL_AND_PASSWORD_ENABLED}
		<form onsubmit={handleSignUpEmail}>
			{#if formState.formErrors.length > 0}
				<div class="my-4 rounded-md bg-red-500 p-2 text-white">
					<ul>
						{#each formState.formErrors as err (err)}
							<li>{err}</li>
						{/each}
					</ul>
				</div>
			{/if}

			<Input type="email" name="email" label="Email" form={formState} />
			<Input type="text" name="username" label="Display Name" form={formState} />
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

	<SocialLogin leadingSpacer={LOGIN_EMAIL_AND_PASSWORD_ENABLED} />

	{#snippet footer()}
		Already have an Account? <a class="font-bold" href={resolve('/auth/login')}>Sign In</a>
	{/snippet}
</AuthLayout>
