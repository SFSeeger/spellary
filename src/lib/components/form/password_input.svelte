<script lang="ts" generics="F extends FormSchema">
	import type { FormSchema, FormState, Path } from '#lib/form/form_state.svelte.ts';
	import type { HTMLInputAttributes } from 'svelte/elements';
	import PlainPasswordInput from './plain_password_input.svelte';

	interface Props<T extends FormSchema> extends Omit<HTMLInputAttributes, 'type' | 'form'> {
		form: FormState<T>;
		name: Path<T>;
		label?: string;
	}

	const { form, name, ...rest }: Props<F> = $props();

	const field = $derived(form.field(name));
</script>

<PlainPasswordInput
	{...rest}
	{...field.attributes}
	onblur={field.onblur}
	errors={field.errors}
	bind:value={field.value}
/>
