import {
	type AnyMySqlColumn,
	mysqlEnum,
	primaryKey,
	snakeCase,
	varchar
} from 'drizzle-orm/mysql-core';
import { idColumn, modelTimestamp, userId } from './utils';
import { room } from './room.schema';
import { user } from './auth.schema';

export const roomFile = snakeCase.table('room_file', {
	id: idColumn().primaryKey(),
	roomId: idColumn()
		.notNull()
		.references(() => room.id),

	name: varchar({ length: 255 }).notNull(),
	filePath: varchar({ length: 512 }),
	type: mysqlEnum(['folder', 'file']).notNull(),
	mime: varchar({ length: 255 }),

	parentId: idColumn()
		.notNull()
		.references((): AnyMySqlColumn => roomFile.id),

	createdBy: userId().references(() => user.id),
	...modelTimestamp()
});

export const playlist = snakeCase.table('playlist', {
	id: idColumn().primaryKey(),
	name: varchar({ length: 255 }).notNull(),

	roomId: idColumn()
		.notNull()
		.references(() => room.id),
	createdBy: userId().references(() => user.id),
	...modelTimestamp()
});

export const playlistFile = snakeCase.table(
	'playlist_file',
	{
		playlistId: idColumn()
			.notNull()
			.references(() => playlist.id),
		roomFileId: idColumn()
			.notNull()
			.references(() => roomFile.id)
	},
	(t) => [primaryKey({ columns: [t.playlistId, t.roomFileId] })]
);
