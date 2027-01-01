<script lang="ts" generics="F extends FormSchema">
	import type { FormSchema, FormState, Path } from '#lib/form/form_state.svelte.ts';
	import PlainInput from './plain_input.svelte';
	import type { HTMLInputAttributes } from 'svelte/elements';

	interface Props<T extends FormSchema> extends Omit<HTMLInputAttributes, 'form'> {
		form: FormState<T>;
		name: Path<T>;
		label?: string;
	}

	const { form, name, ...rest }: Props<F> = $props();

	const field = $derived(form.field(name));
</script>

<PlainInput
	{...rest}
	{...field.attributes}
	onblur={field.onblur}
	errors={field.errors}
	bind:value={field.value}
/>
