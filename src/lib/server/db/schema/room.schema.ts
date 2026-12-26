import {
	boolean,
	longtext,
	mysqlEnum,
	primaryKey,
	snakeCase,
	unique,
	varchar
} from 'drizzle-orm/mysql-core';
import { user, userId } from '#lib/server/db/schema/auth.schema.ts';
import { idColumn, modelTimestamp } from '#lib/server/db/schema/utils.ts';

export const room = snakeCase.table('room', {
	id: idColumn().primaryKey(),
	image: varchar({ length: 512 }),
	name: varchar({ length: 255 }).notNull(),
	description: longtext(),

	createdBy: userId(),
	...modelTimestamp
});

export const roomUser = snakeCase.table(
	'room_user',
	{
		userId: userId()
			.notNull()
			.references(() => user.id),
		roomId: idColumn()
			.notNull()
			.references(() => room.id),
		userPermission: mysqlEnum(['admin', 'player']),
		isDefault: boolean().default(false)
	},
	(t) => [primaryKey({ columns: [t.userId, t.roomId] }), unique().on(t.userId, t.isDefault)]
);
