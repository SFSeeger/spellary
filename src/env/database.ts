import { booleanString, type EnvVarSchema, runtime } from './utils.ts';
import * as v from 'valibot';

const vars = {
	DATABASE_URL: {
		description: 'The database connection string.',
		schema: runtime(v.string())
	},
	NO_MIGRATE: {
		description: 'Flag to skip database migrations.',
		schema: v.optional(booleanString, 'false')
	}
} satisfies EnvVarSchema;

export default vars;
