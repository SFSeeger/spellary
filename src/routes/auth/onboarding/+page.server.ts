import { auth, onboardingRequired } from '#lib/server/auth.ts';
import { fail, redirect } from '@sveltejs/kit';
import { getSafeRedirect, withRedirect } from '#lib/utils/redirect.ts';
import { resolve } from '$app/paths';
import type { Actions, PageServerLoad } from './$types';
import * as v from 'valibot';
import { usernameRules } from '#lib/validation/auth.ts';
import { db } from '#lib/server/db/index.ts';
import { user } from '#lib/server/db/schema/index.ts';
import { count, eq } from 'drizzle-orm';

export const load: PageServerLoad = ({ locals }) => {
	if (!locals?.user) {
		return redirect(302, withRedirect(resolve('/auth/(guest)/login'), '/auth/(guest)/onboarding'));
	}

	if (!onboardingRequired(locals.user)) {
		return redirect(302, '/');
	}
};

export const actions = {
	default: async ({ request, url }) => {
		const data = await request.formData();
		const username = data.get('username');
		const parseResult = v.safeParse(usernameRules, username);

		if (!parseResult.success) {
			return fail(400, {
				fieldErrors: {
					username: parseResult.issues.map((issue) => issue.message)
				}
			});
		}

		const [usernameResult] = await db
			.select({ count: count(user.username) })
			.from(user)
			.where(eq(user.username, parseResult.output));

		if (usernameResult.count > 0) {
			return fail(400, {
				fieldErrors: {
					username: ['Username is already taken.']
				}
			});
		}

		await auth.api.updateUser({
			body: {
				username: parseResult.output
			},
			headers: request.headers
		});
		return redirect(302, getSafeRedirect(url, '/'));
	}
} satisfies Actions;
