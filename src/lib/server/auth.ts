import {
	BETTER_AUTH_SECRET,
	LOGIN_GOOGLE_CLIENT_ID,
	LOGIN_GOOGLE_CLIENT_SECRET,
	LOGIN_SSO_CLIENT_ID,
	LOGIN_SSO_CLIENT_SECRET,
	LOGIN_SSO_DISCOVERY_URL
} from '$app/env/private';
import {
	LOGIN_EMAIL_AND_PASSWORD_ENABLED,
	LOGIN_GOOGLE_ENABLED,
	LOGIN_SSO_ENABLED,
	ORIGIN
} from '$app/env/public';
import { betterAuth } from 'better-auth/minimal';
import { drizzleAdapter } from '@better-auth/drizzle-adapter/relations-v2';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import { db } from '#lib/server/db/index.ts';
import { genericOAuth } from 'better-auth/plugins';
import * as schema from '#lib/server/db/schema/index.ts';
import { APIError, createAuthMiddleware } from 'better-auth/api';
import * as v from 'valibot';
import { passwordRules } from '#lib/validation/auth.ts';

const passwordValidationRequiredRoutes = ['/signup/email', '/reset-password', '/change-password'];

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
	database: drizzleAdapter(db, { provider: 'mysql', schema, camelCase: false, transaction: true }),

	user: {
		additionalFields: {
			username: {
				type: 'string',
				unique: true,
				required: true,
				input: true
			}
		}
	},

	emailAndPassword: {
		enabled: LOGIN_EMAIL_AND_PASSWORD_ENABLED,
		// eslint-disable-next-line @typescript-eslint/require-await
		sendResetPassword: async ({ user, url, token }) => {
			console.info(
				`Sending password reset email to ${user.email} with token ${token} and url ${url}\nPassword reset link: ${url}?token=${token}`
			);
		}
	},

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

	hooks: {
		// eslint-disable-next-line @typescript-eslint/require-await
		before: createAuthMiddleware(async (ctx) => {
			if (passwordValidationRequiredRoutes.includes(ctx.path)) {
				const result = v.safeParse(v.object({ password: passwordRules }), ctx.body);
				if (!result.success) {
					throw new APIError(400, {
						message: result.issues.map((issue) => issue.message).join(', ')
					});
				}
			}
			return;
		})
	},

	telemetry: {
		enabled: false
	}
});
