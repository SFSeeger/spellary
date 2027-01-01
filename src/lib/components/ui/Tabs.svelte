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
			class="relative block h-12 w-[156px] shrink-0 text-left focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
			onclick={() => (value = tab.id)}
			onkeydown={(event) => handleKeydown(event, index)}
		>
			<img
				src={ribbonBacking}
				alt=""
				aria-hidden="true"
				class="absolute top-[2px] left-0 h-[35.1765px] w-[156px]"
			/>
			<img
				src={ribbonFace}
				alt=""
				aria-hidden="true"
				class="absolute top-0 left-0 h-[35.1765px] w-[156px]"
			/>
			<span
				class="absolute top-[13px] left-[17px] text-[11px] leading-[normal] font-semibold text-plum"
			>
				{tab.numeral}
			</span>
			<span
				class="absolute top-[10px] left-[46px] font-display text-[15px] leading-[normal] font-bold text-ink"
			>
				{tab.label}
			</span>
			<span
				class="absolute top-[10px] left-[121px] text-[18px] leading-[normal] font-semibold text-plum"
				aria-hidden="true"
			>
				›
			</span>
		</button>
	{/each}
</div>
