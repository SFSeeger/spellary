<script lang="ts">
	import Button from '../button.svelte';
	import Input from './input.svelte';
	import { Eye, EyeClosed } from '@lucide/svelte';
	import type { ComponentProps } from 'svelte';

	interface Props extends Omit<ComponentProps<typeof Input>, 'type' | 'trailing'> {
		value: string;
	}

	let { value = $bindable(), label = 'Password', ...props }: Props = $props();
	let visible = $state(false);
</script>

<Input {...props} bind:value {label} type={visible ? 'text' : 'password'}>
	{#snippet trailing()}
		<Button
			variant="ghost"
			type="button"
			class="p-1"
			aria-label={visible ? 'Hide password' : 'Show password'}
			onclick={() => (visible = !visible)}
		>
			{#if visible}
				<Eye />
			{:else}
				<EyeClosed />
			{/if}
		</Button>
	{/snippet}
</Input>
