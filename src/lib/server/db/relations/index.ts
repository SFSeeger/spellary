import { defineRelations } from 'drizzle-orm';
import * as schema from '#lib/server/db/schema/index.ts';
import { authRelations } from './auth.relations.ts';

export const relations = {
	...defineRelations(schema),
	...authRelations
};
