<script lang="ts">
	import AuthLayout from '#lib/components/auth/auth_layout.svelte';
	import { usernameRules } from '#lib/validation/auth.ts';
	import * as v from 'valibot';
	import { FormState } from '#lib/form/form_state.svelte.ts';
	import Input from '#lib/components/form/input.svelte';
	import FormButton from '#lib/components/form/form_button.svelte';

	const schema = v.object({
		username: usernameRules
	});

	const formState = new FormState({
		schema
	});
</script>

<AuthLayout title="Finish setting up your account">
	<div class="flex flex-col gap-4">
		<p class="text-sm text-gray-500">
			You have successfully signed in, but you need to finish setting up your account before you can
			continue.
		</p>
	</div>

	<form method="POST" {@attach formState.enhance()}>
		<Input form={formState} name="username" label="Username" />
		<FormButton form={formState} />
	</form>
</AuthLayout>
