import {
	type Handle,
	type HandleServerError,
	sequence,
	type ServerInit
} from '@sveltejs/kit/hooks';
import { init as initDb, shutdown } from '#lib/server/db/index.ts';
import { building } from '$app/env';
import { auth, onboardingRequired } from '#lib/server/auth.ts';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { redirect } from '@sveltejs/kit';

const handleBetterAuth: Handle = async ({ event, resolve }) => {
	const session = await auth.api.getSession({ headers: event.request.headers });

	if (session) {
		event.locals.session = session.session;
		event.locals.user = session.user;
	}

	return svelteKitHandler({ event, resolve, auth, building });
};

const AUTH_GUARD_GUEST_ONLY_GROUP = 'guest';
const AUTH_GUARD_AUTHENTICATED_ONLY_GROUP = 'protected';

const handleAuthGuard: Handle = async ({ event, resolve }) => {
	const id = event.route.id ?? '';
	if (id.includes(`/(${AUTH_GUARD_GUEST_ONLY_GROUP})`) && event.locals.session) {
		return redirect(303, '/');
	}
	if (
		event.locals.user &&
		onboardingRequired(event.locals.user) &&
		!id.includes('/auth/onboarding')
	) {
		return redirect(
			303,
			'/auth/onboarding' + '?redirectTo=' + encodeURIComponent(event.url.pathname)
		);
	}
	if (id.includes(`/(${AUTH_GUARD_AUTHENTICATED_ONLY_GROUP})`) && !event.locals.session) {
		return redirect(303, '/auth/login?redirectTo=' + encodeURIComponent(event.url.pathname));
	}
	return resolve(event);
};

export const handle: Handle = sequence(handleBetterAuth, handleAuthGuard);

export const init: ServerInit = async () => {
	// Attach shutdown handler to close database connections
	process.on('sveltekit:shutdown', () => {
		void shutdown();
	});

	// Migrate the database if necessary
	await initDb();
};

export const handleError: HandleServerError = ({ error }) => {
	if (error instanceof Error) {
		console.error('Error occurred during request handling:', error.message);
		console.error(error.stack);
	} else {
		console.error('Unknown error occurred during request handling:', error);
	}

	// Todo: Implement returning a more detailed error message based on the error type and context

	return {
		message: 'An unexpected error occurred. Please try again later.'
	};
};
