import * as v from 'valibot';
import { booleanString, type EnvVarSchema, runtime } from './utils.ts';

const vars = {
	BETTER_AUTH_SECRET: {
		description:
			'Secret used to sign tokens. For production use 32 characters generated with high entropy. See [Better Auth installation](https://www.better-auth.com/docs/installation).',
		schema: runtime(v.pipe(v.string(), v.minLength(32)))
	},
	LOGIN_EMAIL_AND_PASSWORD_ENABLED: {
		public: true,
		description: 'Flag to enable email and password authentication.',
		schema: v.optional(booleanString, 'true')
	},
	LOGIN_EMAIL_AND_PASSWORD_SIGNUP_ENABLED: {
		public: true,
		description: 'Flag to enable email and password signup.',
		schema: v.optional(booleanString, 'true')
	},
	LOGIN_GOOGLE_ENABLED: {
		public: true,
		description: 'Flag to enable Google authentication.',
		schema: v.optional(booleanString, 'false')
	},
	LOGIN_GOOGLE_CLIENT_ID: {
		description: 'The Google client ID.',
		schema: v.optional(v.string())
	},
	LOGIN_GOOGLE_CLIENT_SECRET: {
		description: 'The Google client secret.',
		schema: v.optional(v.string())
	},
	LOGIN_SSO_ENABLED: {
		public: true,
		description: 'Flag to enable SSO authentication.',
		schema: v.optional(booleanString, 'false')
	},
	LOGIN_SSO_CLIENT_ID: {
		description: 'The SSO client ID.',
		schema: v.optional(v.string())
	},
	LOGIN_SSO_CLIENT_SECRET: {
		description: 'The SSO client secret.',
		schema: v.optional(v.string())
	},
	LOGIN_SSO_DISCOVERY_URL: {
		description: 'The SSO discovery URL.',
		schema: v.optional(v.string())
	}
} satisfies EnvVarSchema;

export default vars;
