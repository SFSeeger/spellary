import { ORIGIN } from '$app/env/public';
import { createAuthClient } from 'better-auth/svelte';

export const { signIn, signUp, useSession } = createAuthClient({
	baseURL: ORIGIN
});
