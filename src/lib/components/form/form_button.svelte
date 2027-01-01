<script lang="ts" generics="F extends FormSchema">
	import type { FormSchema, FormState } from '#lib/form/form_state.svelte.ts';
	import type { ComponentProps } from 'svelte';
	import Button from '../button.svelte';

	interface Props<T extends FormSchema> extends Omit<ComponentProps<typeof Button>, 'form'> {
		form: FormState<T>;
		text?: string;
		submitText?: string;
	}

	const { form, text = 'Submit', submitText = 'Submitting', ...rest }: Props<F> = $props();
</script>

<Button
	{...rest}
	disabled={form.isSubmitting || !form.isTouched || form.hasErrors}
	loading={form.isSubmitting}
>
	{#if form.isSubmitting}
		{submitText ?? text}
	{:else}
		{text}
	{/if}
</Button>
