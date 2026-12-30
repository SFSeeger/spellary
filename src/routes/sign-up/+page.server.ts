import { redirect } from '@sveltejs/kit';
import { LOGIN_EMAIL_AND_PASSWORD_SIGNUP_ENABLED } from '$app/env/public';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	if (locals.user) {
		return redirect(302, '/');
	}
	if (!LOGIN_EMAIL_AND_PASSWORD_SIGNUP_ENABLED) {
		return redirect(302, '/');
	}
	return {};
};
