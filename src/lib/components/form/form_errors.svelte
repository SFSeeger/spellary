<script lang="ts" generics="F extends FormSchema">
	import type { FormSchema, FormState } from '#lib/form/form_state.svelte.ts';

	interface Props<T extends FormSchema> {
		form: FormState<T>;
	}

	const { form }: Props<F> = $props();
</script>

{#if form.formErrors.length > 0}
	<div class="my-4 rounded-md bg-red-500 p-2 text-white">
		<ul>
			{#each form.formErrors as err (err)}
				<li>{err}</li>
			{/each}
		</ul>
	</div>
{/if}
