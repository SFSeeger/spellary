<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import ribbonBacking from '#lib/assets/ribbon-bookmark-backing.svg';
	import ribbonFace from '#lib/assets/ribbon-bookmark-face.svg';

	interface TabItem {
		id: string;
		numeral: string;
		label: string;
		panelId: string;
	}

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'aria-label'> {
		tabs: TabItem[];
		value: string;
		label: string;
	}

	let { tabs, value = $bindable(), label, class: className, ...rest }: Props = $props();
	let tabButtons = $state<Array<HTMLButtonElement | undefined>>([]);

	function handleKeydown(event: KeyboardEvent, index: number) {
		if (tabs.length === 0) return;

		let nextIndex: number | undefined;
		if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
		if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
		if (event.key === 'Home') nextIndex = 0;
		if (event.key === 'End') nextIndex = tabs.length - 1;
		if (nextIndex === undefined) return;

		event.preventDefault();
		value = tabs[nextIndex].id;
		tabButtons[nextIndex]?.focus();
	}
</script>

<div
	{...rest}
	role="tablist"
	aria-label={label}
	aria-orientation="horizontal"
	class={['flex flex-wrap items-start gap-2', className]}
>
	{#each tabs as tab, index (tab.id)}
		<button
			bind:this={tabButtons[index]}
			type="button"
			role="tab"
			id={tab.id}
			aria-controls={tab.panelId}
			aria-selected={value === tab.id}
			tabindex={value === tab.id ? 0 : -1}
			class="relative block h-12 w-39 shrink-0 text-left focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
			onclick={() => (value = tab.id)}
			onkeydown={(event) => handleKeydown(event, index)}
		>
			<img
				src={ribbonBacking}
				alt=""
				aria-hidden="true"
				class="absolute top-0.5 left-0 h-[2.1985rem] w-39"
			/>
			<img
				src={ribbonFace}
				alt=""
				aria-hidden="true"
				class="absolute top-0 left-0 h-[2.1985rem] w-39"
			/>
			<span
				class="absolute top-3.25 left-4.25 text-[0.6875rem] leading-[normal] font-semibold text-plum"
			>
				{tab.numeral}
			</span>
			<span
				class="absolute top-2.5 left-11.5 font-display text-[0.9375rem] leading-[normal] font-bold text-ink"
			>
				{tab.label}
			</span>
			<span
				class="absolute top-2.5 left-30.25 text-[1.125rem] leading-[normal] font-semibold text-plum"
				aria-hidden="true"
			>
				›
			</span>
		</button>
	{/each}
</div>
