import { bigint, timestamp, varchar } from 'drizzle-orm/mysql-core';

export const modelTimestamp = () => ({
	createdAt: timestamp({ fsp: 3 }).defaultNow().notNull(),
	updatedAt: timestamp({ fsp: 3 })
		.$onUpdate(() => new Date())
		.notNull()
});

export const userId = (name?: string) =>
	name ? varchar(name, { length: 36 }) : varchar({ length: 36 });

export const idColumn = (name?: string) =>
	name
		? bigint(name, { unsigned: true, mode: 'bigint' })
		: bigint({ unsigned: true, mode: 'bigint' });
