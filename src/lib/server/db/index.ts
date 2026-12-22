import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { migrate } from 'drizzle-orm/mysql2/migrator';
import * as schema from './schema';
import { DATABASE_URL } from '$app/env/private';

if (!DATABASE_URL) throw new Error('DATABASE_URL is not set');

const client = mysql.createPool(DATABASE_URL);

export const db = drizzle(client, { schema, mode: 'default' });

export const shutdown = async () => {
	await client.end();
};

export const init = async () => {
	if (!import.meta.env.DEV) {
		console.info('Running migrations...');
		await migrate(db, { migrationsFolder: './drizzle' });
		console.info('Success! Migrations completed.');
	}
};
