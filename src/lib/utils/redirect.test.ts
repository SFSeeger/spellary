import { expect, it } from 'vitest';
import { getSafeRedirect, withRedirect } from '#lib/utils/redirect.ts';

it('should add the redirect url to the path when supplied', () => {
	expect(withRedirect('/login', '/dashboard')).toBe('/login?redirectTo=%2Fdashboard');
	expect(withRedirect('https://example.com/test', '/dashboard')).toBe(
		'https://example.com/test?redirectTo=%2Fdashboard'
	);
});

it('should not add a search param to URL on slash', () => {
	expect(withRedirect('/login', '/')).toBe('/login');
	expect(withRedirect('https://example.com/test', '/')).toBe('https://example.com/test');
});

it('should reject urls that are not the origin', () => {
	const base = new URL('https://example.com/login');
	base.searchParams.set('redirectTo', 'https://evil.com');

	expect(getSafeRedirect(base, '/')).toBe('/');
});

it('should keep parameters in the URL', () => {
	expect(
		getSafeRedirect(new URL('https://example.com/login?redirectTo=/dashboard?foo=bar'), '/')
	).toBe('/dashboard?foo=bar');
	expect(
		getSafeRedirect(
			new URL('https://example.com/login?redirectTo=%2Fdashboard%3Ffoo=bar%26baz=qux'),
			'/'
		)
	).toBe('/dashboard?foo=bar&baz=qux');
});
