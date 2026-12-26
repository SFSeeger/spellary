import { bigint, timestamp } from 'drizzle-orm/mysql-core';

export const modelTimestamp = () => ({
	createdAt: timestamp({ fsp: 3 }).defaultNow().notNull(),
	updatedAt: timestamp({ fsp: 3 })
		.$onUpdate(() => new Date())
		.notNull()
});

export const idColumn = (name?: string) =>
	name
		? bigint(name, { unsigned: true, mode: 'bigint' })
		: bigint({ unsigned: true, mode: 'bigint' });
