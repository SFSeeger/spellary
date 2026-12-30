import { ORIGIN } from '$app/env/public';
import { createAuthClient } from 'better-auth/svelte';
import { inferAdditionalFields } from 'better-auth/client/plugins';
import type { auth } from '#lib/server/auth.ts';

export const authClient = createAuthClient({
	baseURL: ORIGIN,
	plugins: [inferAdditionalFields<typeof auth>()]
});
