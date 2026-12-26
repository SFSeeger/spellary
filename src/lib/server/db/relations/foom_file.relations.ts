import { defineRelations } from 'drizzle-orm';
import * as schema from '#lib/server/db/schema/index.ts';

export const roomFileRelations = defineRelations(schema, (r) => ({
	roomFile: {
		parent: r.one.roomFile({
			from: r.roomFile.parentId,
			to: r.roomFile.id,
			optional: true,
			alias: 'parent'
		}),
		room: r.one.room({
			from: r.roomFile.roomId,
			to: r.room.id,
			optional: false,
			alias: 'room'
		}),
		creator: r.one.user({
			from: r.roomFile.createdBy,
			to: r.user.id,
			optional: false,
			alias: 'creator'
		})
	},
	playlist: {
		room: r.one.room({
			from: r.playlist.roomId,
			to: r.room.id,
			optional: false,
			alias: 'room'
		}),
		creator: r.one.user({
			from: r.playlist.createdBy,
			to: r.user.id,
			optional: false,
			alias: 'creator'
		}),
		files: r.many.roomFile({
			from: r.roomFile.id.through(r.playlistFile.roomFileId),
			to: r.playlistFile.playlistId.through(r.playlistFile.playlistId)
		})
	}
}));
