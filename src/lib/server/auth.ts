import {
	BETTER_AUTH_SECRET,
	LOGIN_EMAIL_AND_PASSWORD_ENABLED,
	LOGIN_SSO_ENABLED,
	ORIGIN,
	LOGIN_GOOGLE_ENABLED,
	LOGIN_GOOGLE_CLIENT_ID,
	LOGIN_GOOGLE_CLIENT_SECRET,
	LOGIN_SSO_CLIENT_ID,
	LOGIN_SSO_CLIENT_SECRET,
	LOGIN_SSO_DISCOVERY_URL
} from '$app/env/private';
import { betterAuth } from 'better-auth/minimal';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import { db } from '#lib/server/db/index.ts';
import { genericOAuth } from 'better-auth/plugins';

if (LOGIN_GOOGLE_ENABLED && !(LOGIN_GOOGLE_CLIENT_ID && LOGIN_GOOGLE_CLIENT_SECRET)) {
	throw new Error(
		'LOGIN_GOOGLE_ENABLED is true, but LOGIN_GOOGLE_CLIENT_ID or LOGIN_GOOGLE_CLIENT_SECRET is not set.'
	);
}

if (
	LOGIN_SSO_ENABLED &&
	!(LOGIN_SSO_CLIENT_ID && LOGIN_SSO_CLIENT_SECRET && LOGIN_SSO_DISCOVERY_URL)
) {
	throw new Error(
		'LOGIN_SSO_ENABLED is true, but LOGIN_SSO_CLIENT_ID, LOGIN_SSO_CLIENT_SECRET, or LOGIN_SSO_DISCOVERY_URL is not set.'
	);
}

export const auth = betterAuth({
	baseURL: ORIGIN,
	secret: BETTER_AUTH_SECRET,
	database: drizzleAdapter(db, { provider: 'mysql', transaction: true }),
	emailAndPassword: { enabled: LOGIN_EMAIL_AND_PASSWORD_ENABLED },
	socialProviders: {
		google: {
			enabled: LOGIN_GOOGLE_ENABLED,
			clientId: LOGIN_GOOGLE_CLIENT_ID!,
			clientSecret: LOGIN_GOOGLE_CLIENT_SECRET
		}
	},
	plugins: [
		...(LOGIN_SSO_ENABLED
			? [
					genericOAuth({
						config: [
							{
								providerId: 'generic-oauth',
								clientId: LOGIN_SSO_CLIENT_ID!,
								clientSecret: LOGIN_SSO_CLIENT_SECRET,
								discoveryUrl: LOGIN_SSO_DISCOVERY_URL!
							}
						]
					})
				]
			: []),
		sveltekitCookies(getRequestEvent) // make sure this is the last plugin in the array
	],
	advanced: {
		database: {
			joins: true
		}
	}
});
