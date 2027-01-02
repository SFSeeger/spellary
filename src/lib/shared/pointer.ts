import * as v from 'valibot';

// Map coordinates. The bounds are the ones the old app clamped to.
const coordinate = v.pipe(v.number(), v.finite(), v.minValue(-5000), v.maxValue(50000));

const position = { x: coordinate, y: coordinate };

// Added by the server, so a client cannot claim to be someone else.
const sender = { clientId: v.string(), name: v.string() };

const id = v.optional(v.string());

export const pointerClientMessages = [
	v.object({ type: v.literal('pointer:move'), id, data: v.object(position) }),
	v.object({ type: v.literal('pointer:ping'), id, data: v.object(position) }),
	v.object({ type: v.literal('pointer:hide'), id, data: v.object({}) })
] as const;

export const pointerServerMessages = [
	v.object({ type: v.literal('pointer:move'), data: v.object({ ...sender, ...position }) }),
	v.object({ type: v.literal('pointer:ping'), data: v.object({ ...sender, ...position }) }),
	v.object({ type: v.literal('pointer:hide'), data: v.object({ clientId: v.string() }) })
] as const;
