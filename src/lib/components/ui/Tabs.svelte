<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import ribbonBacking from '#lib/assets/ribbon-bookmark-backing.svg';
	import ribbonFace from '#lib/assets/ribbon-bookmark-face.svg';

	interface TabItem {
		id: string;
		numeral?: string;
		label: string;
		panelId: string;
	}

	interface Props extends Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'aria-label'> {
		tabs: TabItem[];
		value: string;
		label: string;
		variant?: 'ribbon' | 'underline';
	}

	let {
		tabs,
		value = $bindable(),
		label,
		variant = 'ribbon',
		class: className,
		...rest
	}: Props = $props();
	let tabButtons = $state<Array<HTMLButtonElement | undefined>>([]);
	let selectedIndex = $derived(tabs.findIndex((tab) => tab.id === value));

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
	class={['flex items-start', variant === 'ribbon' ? 'flex-wrap gap-2' : 'relative', className]}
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
			class={[
				'focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-primary',
				variant === 'ribbon'
					? 'relative block h-12 w-39 shrink-0 text-left focus-visible:outline-offset-2'
					: 'min-h-11 min-w-0 flex-1 border-b border-control-disabled py-2.5 text-sm leading-[normal] transition-colors focus-visible:-outline-offset-2 motion-reduce:transition-none',
				variant === 'underline' &&
					(value === tab.id
						? 'font-semibold text-base-content'
						: 'font-medium text-muted hover:text-base-content')
			]}
			onclick={() => (value = tab.id)}
			onkeydown={(event) => handleKeydown(event, index)}
		>
			{#if variant === 'underline'}
				{tab.label}
			{:else}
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
					class="absolute top-3.25 left-4.25 text-[0.6875rem] leading-[normal] font-semibold text-primary"
				>
					{tab.numeral}
				</span>
				<span
					class="absolute top-2.5 left-11.5 font-display text-[0.9375rem] leading-[normal] font-bold text-base-content"
				>
					{tab.label}
				</span>
				<span
					class="absolute top-2.5 left-30.25 text-[1.125rem] leading-[normal] font-semibold text-primary"
					aria-hidden="true"
				>
					›
				</span>
			{/if}
		</button>
	{/each}
	{#if variant === 'underline' && selectedIndex >= 0}
		<span
			aria-hidden="true"
			class="pointer-events-none absolute bottom-0 left-0 h-0.5 bg-primary transition-transform duration-200 ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none"
			style:width="{100 / tabs.length}%"
			style:transform="translateX({selectedIndex * 100}%)"
		></span>
	{/if}
</div>
