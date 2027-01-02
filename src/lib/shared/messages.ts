/**
 * The realtime contract between browser and server. Every message is `{ type, id?, data }`.
 * A client may set `id` to match a reply to its request.
 */
import * as v from 'valibot';
import { pointerClientMessages, pointerServerMessages } from './pointer';

export const errorMessageSchema = v.object({
	type: v.literal('error'),
	id: v.optional(v.string()),
	data: v.object({
		code: v.picklist(['invalid_json', 'invalid_message']),
		message: v.string()
	})
});

/** Sent by the browser */
export const clientMessageSchema = v.variant('type', [...pointerClientMessages]);

/** Sent by the server */
export const serverMessageSchema = v.variant('type', [
	...pointerServerMessages,
	errorMessageSchema
]);

export type ClientMessage = v.InferOutput<typeof clientMessageSchema>;
export type ServerMessage = v.InferOutput<typeof serverMessageSchema>;
export type ErrorMessage = v.InferOutput<typeof errorMessageSchema>;

export type ParseResult<T> =
	{ success: true; message: T } | { success: false; error: ErrorMessage };

/** Never throws. On failure, `error` is ready to be sent back to the sender. */
export const parseMessage = <T extends v.GenericSchema>(
	schema: T,
	raw: string
): ParseResult<v.InferOutput<T>> => {
	let json: unknown;
	try {
		json = JSON.parse(raw);
	} catch {
		return failure('invalid_json', 'Message is not valid JSON');
	}

	const result = v.safeParse(schema, json);
	if (result.success) {
		return { success: true, message: result.output };
	}

	const withId = v.safeParse(v.object({ id: v.string() }), json);
	return failure(
		'invalid_message',
		v.summarize(result.issues),
		withId.success ? withId.output.id : undefined
	);
};

const failure = (
	code: ErrorMessage['data']['code'],
	message: string,
	id?: string
): { success: false; error: ErrorMessage } => ({
	success: false,
	error: { type: 'error', ...(id !== undefined && { id }), data: { code, message } }
});
