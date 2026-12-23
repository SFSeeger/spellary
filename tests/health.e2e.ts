import { expect, test } from '@playwright/test';

test('health endpoint responds successfully', async ({ request }) => {
	const response = await request.get('/api/health/running');

	expect(response.ok()).toBe(true);
	expect(await response.json()).toEqual({ status: 'OK' });
});
