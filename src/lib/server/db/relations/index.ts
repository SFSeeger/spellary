import { defineRelations } from 'drizzle-orm';
import * as schema from '#lib/server/db/schema/index.ts';
import { authRelations } from '#lib/server/db/schema/auth.schema.ts';
import { roomRelations } from './room.relations.ts';
import { roomFileRelations } from './room_file.relations.ts';

export const relations = {
	...defineRelations(schema),
	...authRelations,
	...roomRelations,
	...roomFileRelations
};
