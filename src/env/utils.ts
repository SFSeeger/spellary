import * as v from 'valibot';
import { building } from '$app/env';
import type { EnvVarConfig } from '@sveltejs/kit/env';

// Helper function to apply runtime schema modifications based on the build environment.
// IMPORTANT: DO NOT USE FOR VARIABLES WITH STATIC VALUES. (static: true)!
export const runtime = <T extends v.GenericSchema>(schema: T) =>
	building ? v.optional(schema) : schema;

export const booleanString = v.pipe(
	v.picklist(['true', 'false']),
	v.transform((value) => value === 'true')
);

export type EnvVarSchema = Record<string, EnvVarConfig<unknown>>;
