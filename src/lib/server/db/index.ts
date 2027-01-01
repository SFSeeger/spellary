import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { migrate } from 'drizzle-orm/mysql2/migrator';
import { DATABASE_URL, NO_MIGRATE } from '$app/env/private';
import { relations } from '#lib/server/db/relations/index.ts';

if (!DATABASE_URL || typeof DATABASE_URL !== 'string') throw new Error('DATABASE_URL is not set');

const poolConnection = mysql.createPool(DATABASE_URL);

export const db = drizzle({ client: poolConnection, relations });

export const shutdown = async () => {
	await poolConnection.end();
};

export const init = async () => {
	if (import.meta.env.PROD && !NO_MIGRATE) {
		console.info('Running migrations...');
		await migrate(db, { migrationsFolder: './drizzle' });
		console.info('Success! Migrations completed.');
	}
};
