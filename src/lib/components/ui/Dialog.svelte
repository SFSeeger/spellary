<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLDialogAttributes } from 'svelte/elements';

	interface Props extends Omit<
		HTMLDialogAttributes,
		'id' | 'open' | 'title' | 'aria-labelledby' | 'aria-describedby' | 'onclose'
	> {
		id: string;
		eyebrow?: string;
		title: string;
		children: Snippet;
		actions?: Snippet;
		open?: boolean;
		onClose?: () => void;
	}

	let {
		id,
		eyebrow,
		title,
		children,
		actions,
		open = $bindable(false),
		onClose,
		class: className,
		...rest
	}: Props = $props();

	let dialog = $state<HTMLDialogElement>();

	$effect(() => {
		if (!dialog) return;

		if (open && !dialog.open) {
			dialog.showModal();
		} else if (!open && dialog.open) {
			dialog.close();
		}
	});

	function handleClose() {
		open = false;
		onClose?.();
	}
</script>

<dialog
	{...rest}
	bind:this={dialog}
	{id}
	onclose={handleClose}
	aria-labelledby={`${id}-title`}
	aria-describedby={`${id}-description`}
	class={[
		'm-auto max-h-[calc(100%-2rem)] w-[min(100%-2rem,22.4375rem)] overflow-y-auto rounded-control border border-border bg-base-100 p-3.5 text-base-content shadow-[0_0.25rem_0.5rem_#33241733] backdrop:bg-base-content/50',
		className
	]}
>
	<div class="flex flex-col gap-2.5">
		{#if eyebrow}
			<p
				class="text-[0.625rem] leading-3.75 font-semibold tracking-[0.06875rem] text-primary uppercase"
			>
				{eyebrow}
			</p>
		{/if}
		<h2 id={`${id}-title`} class="text-2xl leading-8">{title}</h2>
		<div id={`${id}-description`} class="text-[0.8125rem] leading-4.5 text-base-content">
			{@render children()}
		</div>
		{#if actions}
			<footer class="flex w-full flex-wrap justify-end gap-2">
				{@render actions()}
			</footer>
		{/if}
	</div>
</dialog>
