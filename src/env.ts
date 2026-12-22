import { building } from '$app/env';
import { defineEnvVars } from '@sveltejs/kit/env';
import * as v from 'valibot';

// Helper function to apply runtime schema modifications based on the build environment.
// IMPORTANT: DO NOT USE FOR VARIABLES WITH STATIC VALUES. (static: true)!
const runtime = <T extends v.GenericSchema>(schema: T) => (building ? v.optional(schema) : schema);

export const variables = defineEnvVars({
	DATABASE_URL: {
		description: 'The database connection string.',
		schema: runtime(v.string())
	},
	ORIGIN: {
		description: 'The app origin (base URL), e.g. `http://localhost:5173`.',
		schema: runtime(v.string())
	},
	BETTER_AUTH_SECRET: {
		description:
			'Secret used to sign tokens. For production use 32 characters generated with high entropy. See [Better Auth installation](https://www.better-auth.com/docs/installation).',
		schema: runtime(v.pipe(v.string(), v.minLength(32)))
	},
	NO_MIGRATE: {
		description: 'Flag to skip database migrations.',
		schema: v.optional(
			v.pipe(
				v.picklist(['true', 'false']),
				v.transform((value) => value === 'true')
			),
			'false'
		)
	}
});
