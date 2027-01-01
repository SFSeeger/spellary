import { goto } from '$app/navigation';
import { browser } from '$app/env';
import type { ReadonlyURL } from '$app/state';

export const REDIRECT_PARAM = 'redirectTo';

export function getSafeRedirect(url: ReadonlyURL, fallback = '/'): string {
	const raw = url.searchParams.get(REDIRECT_PARAM);
	if (!raw) return fallback;
	try {
		const target = new URL(raw, url.origin);
		if (target.origin !== url.origin) return fallback;
		return target.pathname + target.search + target.hash;
	} catch {
		return fallback;
	}
}

export function withRedirect(path: string, redirectTo: string): string {
	return redirectTo === '/' ? path : `${path}?${REDIRECT_PARAM}=${encodeURIComponent(redirectTo)}`;
}

export async function redirectTo(url: string, refreshAll = false) {
	try {
		// eslint-disable-next-line svelte/no-navigation-without-resolve
		await goto(url, { refreshAll });
	} catch {
		if (browser) {
			window.location.href = url;
		}
	}
}
