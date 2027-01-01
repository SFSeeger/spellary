import { defineRelationsPart } from 'drizzle-orm';
import * as schema from '#lib/server/db/schema/index.ts';

export const roomRelations = defineRelationsPart(schema, (r) => ({
	room: {
		creator: r.one.user({
			from: r.room.createdBy,
			to: r.user.id,
			optional: true,
			alias: 'creator'
		}),
		roomUser: r.many.user({
			from: r.room.id.through(r.roomUser.roomId),
			to: r.user.id.through(r.roomUser.userId)
		})
	}
}));
