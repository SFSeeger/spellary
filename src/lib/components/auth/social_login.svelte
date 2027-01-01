<script lang="ts">
	import { LOGIN_GOOGLE_ENABLED, LOGIN_SSO_ENABLED } from '$app/env/public';
	import { authClient } from '#lib/auth-client.ts';
	import Button from '../button.svelte';
	import Spacer from '../layout/spacer.svelte';

	interface Props {
		leadingSpacer?: boolean;
		redirectURL?: string;
	}

	const { leadingSpacer = false, redirectURL = '/' }: Props = $props();

	interface Provider {
		name: string;
		icon?: string;
		provider: string;
	}

	const providers = [
		LOGIN_GOOGLE_ENABLED && {
			provider: 'google',
			name: 'Google'
		},
		LOGIN_SSO_ENABLED && {
			provider: 'generic-oauth',
			name: 'SSO'
		}
	].filter(Boolean) as Array<Provider>;
</script>

{#each providers as provider, i (provider.provider)}
	{#if i > 0 || leadingSpacer}
		<Spacer>OR</Spacer>
	{/if}
	<Button
		class="w-full"
		onclick={async () =>
			await authClient.signIn.social({ provider: provider.provider, callbackURL: redirectURL })}
	>
		Continue with {provider.name}
	</Button>
{/each}
