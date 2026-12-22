import type { Handle, ServerInit } from '@sveltejs/kit/hooks';
import { shutdown, init as initDb } from '#lib/server/db/index.ts';
import { building } from '$app/env';
import { auth } from '#lib/server/auth.ts';
import { svelteKitHandler } from 'better-auth/svelte-kit';

const handleBetterAuth: Handle = async ({ event, resolve }) => {
	const session = await auth.api.getSession({ headers: event.request.headers });

	if (session) {
		event.locals.session = session.session;
		event.locals.user = session.user;
	}

	return svelteKitHandler({ event, resolve, auth, building });
};

export const handle: Handle = handleBetterAuth;

export const init: ServerInit = async () => {
	// Attach shutdown handler to close database connections
	process.on('sveltekit:shutdown', () => {
		void shutdown();
	});

	// Migrate the database if necessary
	await initDb();
};
