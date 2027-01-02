import { describe, expect, it } from 'vitest';
import { clientMessageSchema, parseMessage, serverMessageSchema } from './messages';

const parseClient = (message: unknown) =>
	parseMessage(clientMessageSchema, JSON.stringify(message));

describe('client messages', () => {
	it.each([
		{ type: 'pointer:move', data: { x: 10, y: 20.5 } },
		{ type: 'pointer:ping', id: 'a1', data: { x: -5000, y: 50000 } },
		{ type: 'pointer:hide', data: {} }
	])('accepts $type', (message) => {
		expect(parseClient(message)).toEqual({ success: true, message });
	});

	it.each([
		['an unknown type', { type: 'pointer:teleport', data: { x: 1, y: 1 } }],
		['missing data', { type: 'pointer:move' }],
		['a string coordinate', { type: 'pointer:move', data: { x: '1', y: 1 } }],
		['a coordinate out of bounds', { type: 'pointer:move', data: { x: 50001, y: 1 } }],
		['a message that is not an object', null]
	])('rejects %s', (_, message) => {
		expect(parseClient(message)).toMatchObject({
			success: false,
			error: { type: 'error', data: { code: 'invalid_message' } }
		});
	});

	it('drops a sender name claimed by the client', () => {
		const result = parseClient({ type: 'pointer:move', data: { x: 1, y: 2, name: 'DM' } });

		expect(result).toEqual({
			success: true,
			message: { type: 'pointer:move', data: { x: 1, y: 2 } }
		});
	});

	it('echoes the request id in the error', () => {
		expect(parseClient({ type: 'nope', id: 'a1' })).toMatchObject({ error: { id: 'a1' } });
	});

	it('reports text that is not JSON', () => {
		expect(parseMessage(clientMessageSchema, '{')).toMatchObject({
			success: false,
			error: { data: { code: 'invalid_json' } }
		});
	});
});

describe('server messages', () => {
	it('requires the sender on a broadcast pointer', () => {
		const raw = JSON.stringify({ type: 'pointer:move', data: { x: 1, y: 2 } });

		expect(parseMessage(serverMessageSchema, raw).success).toBe(false);
	});

	it('accepts the error produced by parseMessage', () => {
		const failed = parseMessage(clientMessageSchema, '{');
		if (failed.success) throw new Error('expected a failure');

		expect(parseMessage(serverMessageSchema, JSON.stringify(failed.error)).success).toBe(true);
	});
});
