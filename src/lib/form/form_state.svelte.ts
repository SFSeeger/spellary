import type { GenericSchema } from 'valibot';
import * as v from 'valibot';
import { enhance as kitEnhance, type ActionResult, type SubmitFunction } from '$app/forms';

type FormSchema = GenericSchema;

type FormValues<T extends FormSchema> = v.InferInput<T>;
type FormOutput<T extends FormSchema> = v.InferOutput<T>;
type Path<T extends FormSchema> = v.IssueDotPath<T>;
type FieldErrors<T extends FormSchema> = Partial<Record<Path<T>, readonly string[]>>;
type PathKey<T, K extends string> = T extends readonly (infer U)[]
	? K extends `${number}`
		? U | undefined
		: never
	: K extends keyof T
		? T[K]
		: never;

type PathValue<T, P extends string> = P extends `${infer K}.${infer Rest}`
	? PathValue<NonNullable<PathKey<T, K>>, Rest>
	: PathKey<T, P>;

interface ValidationResult<T extends FormSchema> {
	success: boolean;
	output?: FormOutput<T>;
}

interface FormStateOptions<T extends FormSchema> {
	schema: T;
	initialValues?: FormValues<T>;
}

export interface EnhanceOptions<T extends FormSchema> {
	/** Validate against the schema before submitting (default: true) */
	validate?: boolean;
	/** Reset to the initial values after a successful submit (default: false) */
	resetOnSuccess?: boolean;
	onSubmit?: (input: Parameters<SubmitFunction>[0]) => void | Promise<void>;
	/** Replaces the default `update()` call */
	onResult?: (
		event: Parameters<Exclude<Awaited<ReturnType<SubmitFunction>>, void>>[0] & {
			form: FormState<T>;
		}
	) => void | Promise<void>;
}

export class FormState<T extends FormSchema> {
	readonly schema: T;
	values = $state<FormValues<T>>();
	initialValues = $state.raw<FormValues<T>>();

	formErrors = $state.raw<Array<string>>([]);
	fieldErrors = $state.raw<FieldErrors<T>>({});
	hasErrors = $derived(this.formErrors.length > 0 || Object.keys(this.fieldErrors).length > 0);

	isDirty = $derived(JSON.stringify(this.values) !== JSON.stringify(this.initialValues));

	#touchedFields = $state<Partial<Record<Path<T>, boolean>>>({});
	isTouched = $derived(Object.keys(this.#touchedFields).length > 0);

	#blurredFields = $state<Partial<Record<Path<T>, boolean>>>({});
	#validationRun = 0;

	#submitAttempted = $state(false);
	isSubmitting = $state(false);

	constructor(options: FormStateOptions<T>) {
		this.schema = options.schema;
		const initial = options.initialValues ?? v.getDefaults(this.schema);
		this.values = structuredClone(initial);
		this.initialValues = structuredClone(initial);
	}

	validate = async (): Promise<ValidationResult<T>> => {
		const run = ++this.#validationRun;
		const parseResult = await v.safeParseAsync(this.schema, this.values);
		if (run !== this.#validationRun) {
			// A newer validation run has started, so we ignore this result.
			return { success: false };
		}

		if (parseResult.success) {
			this.#resetErrors();
			return {
				success: true,
				output: parseResult.output
			};
		}

		const flattenedIssues = v.flatten<T>(parseResult.issues);
		this.formErrors = flattenedIssues.root ?? [];
		this.fieldErrors = (flattenedIssues.nested ?? {}) as FieldErrors<T>;

		return {
			success: false
		};
	};

	field = (path: Path<T>) => {
		const getValue = () => this.#getPathValue(this.values as FormValues<T>, path);
		const setValue = (value: ReturnType<typeof getValue>) => {
			this.values ??= {} as FormValues<T>;
			this.#setPathValue(this.values, path, value);
			this.#touchedFields[path] = true;
			if (this.#blurredFields[path]) {
				void this.validate();
			}
		};
		const onBlur = () => {
			this.#blurredFields[path] = true;
			void this.validate();
		};

		const getErrors = (): readonly string[] => {
			if (!this.#blurredFields[path] && !this.#submitAttempted) {
				return [];
			}
			return this.fieldErrors[path] ?? [];
		};

		return {
			get value() {
				return getValue();
			},
			set value(value) {
				setValue(value);
			},
			get errors() {
				return getErrors();
			},
			get attributes() {
				return { name: path, 'aria-invalid': getErrors().length > 0, onBlur };
			}
		};
	};

	#getPathValue = <O, P extends string>(obj: O, path: P): PathValue<O, P> =>
		path.split('.').reduce<unknown>((value, key) => {
			if (typeof value !== 'object' || value === null) return undefined;
			return (value as Record<string, unknown>)[key];
		}, obj) as PathValue<O, P>;

	#setPathValue = <O, P extends string>(obj: O, path: P, value: PathValue<O, P>): void => {
		const keys = path.split('.');
		const lastKey = keys.pop();
		if (!lastKey || typeof obj !== 'object' || obj === null) return;

		let target = obj as Record<string, unknown>;
		for (const [i, key] of keys.entries()) {
			const next = target[key];
			if (typeof next !== 'object' || next === null) {
				// create an array when the following segment is a numeric index
				const newTarget = /^\d+$/.test(keys[i + 1] ?? lastKey) ? [] : {};
				target[key] = newTarget;
				target = newTarget;
			} else {
				target = next as Record<string, unknown>;
			}
		}
		target[lastKey] = value;
	};

	enhance = (options: EnhanceOptions<T> = {}) =>
		kitEnhance(async (input) => {
			this.#submitAttempted = true;

			if (options.validate !== false && !(await this.validate()).success) {
				input.cancel();
				return;
			}

			let cancelled = false;
			await options.onSubmit?.({
				...input,
				cancel: () => {
					cancelled = true;
					input.cancel();
				}
			});
			if (cancelled) return;

			this.isSubmitting = true;
			return async (event) => {
				try {
					this.#applyResult(event.result, options.resetOnSuccess ?? false);
					if (options.onResult) await options.onResult({ ...event, form: this });
					// values live in the state, so don't let the DOM reset overwrite them
					else await event.update({ reset: false });
				} finally {
					this.isSubmitting = false;
				}
			};
		});

	#applyResult = (result: ActionResult, resetOnSuccess: boolean) => {
		if (result.type === 'failure') {
			const data: { formErrors?: string[]; fieldErrors?: FieldErrors<T> } = result.data ?? {};
			this.formErrors = data.formErrors ?? [];
			this.fieldErrors = data.fieldErrors ?? {};
			return;
		}
		if (result.type !== 'success' && result.type !== 'redirect') return;

		if (resetOnSuccess) {
			this.reset();
		} else {
			this.initialValues = $state.snapshot(this.values);
			this.#resetErrors();
			this.#resetTouchedFields();
		}
		this.#blurredFields = {};
		this.#submitAttempted = false;
	};

	reset = () => {
		this.values = structuredClone(this.initialValues);
		this.#resetErrors();
		this.#resetTouchedFields();
	};

	#resetErrors = () => {
		this.formErrors = [];
		this.fieldErrors = {};
	};

	#resetTouchedFields = () => {
		this.#touchedFields = {};
	};
}
