import { defineEnvVars } from '@sveltejs/kit/env';
import * as v from 'valibot';
import { runtime } from './env/utils.ts';
import authVars from './env/auth.ts';
import databaseVars from './env/database.ts';

export const variables = defineEnvVars({
	ORIGIN: {
		public: true,
		description: 'The app origin (base URL), e.g. `http://localhost:5173`.',
		schema: runtime(v.string())
	},
	...databaseVars,
	...authVars
});
