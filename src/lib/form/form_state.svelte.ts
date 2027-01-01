import type { GenericSchema } from 'valibot';
import * as v from 'valibot';
import { enhance as kitEnhance, type SubmitFunction } from '$app/forms';

export type FormSchema = GenericSchema;

export type FormValues<T extends FormSchema> = v.InferInput<T>;
export type FormOutput<T extends FormSchema> = v.InferOutput<T>;
export type Path<T extends FormSchema> = v.IssueDotPath<T>;
export type FieldErrors<T extends FormSchema> = Partial<Record<Path<T>, string[]>>;

interface ValidationResult<T extends FormSchema> {
	success: boolean;
	output?: FormOutput<T>;
}

export interface FormStateOptions<T extends FormSchema> {
	schema: T;
	initialValues?: FormValues<T>;
}

/** Errors reported by the server; returning none means the submit succeeded */
export interface SubmitErrors<T extends FormSchema> {
	formErrors?: string[];
	fieldErrors?: FieldErrors<T>;
}

export interface SubmitOptions {
	/** Reset to the initial values after a successful submit (default: false) */
	resetOnSuccess?: boolean;
}

export interface EnhanceOptions<T extends FormSchema> extends SubmitOptions {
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

	submitAttempted = $state(false);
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
		const getValue = () => this.#getPathValue(this.values, path);
		const setValue = (value: string) => {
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

		const getErrors = (): string[] => {
			if (!(this.#blurredFields[path] || this.submitAttempted)) {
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
			get onblur() {
				return onBlur;
			},
			get attributes() {
				return { name: path, 'aria-invalid': getErrors().length > 0 };
			}
		};
	};

	#getPathValue = (obj: unknown, path: string): string =>
		path.split('.').reduce<unknown>((value, key) => {
			if (typeof value !== 'object' || value === null) return undefined;
			return (value as Record<string, unknown>)[key];
		}, obj) as string;

	#setPathValue = (obj: unknown, path: string, value: string): void => {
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
			this.submitAttempted = true;

			if (!(await this.validate()).success) {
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
					const { result } = event;
					if (result.type === 'failure') this.#applyResult(result.data ?? {});
					else if (result.type === 'success' || result.type === 'redirect')
						this.#applyResult(undefined, options.resetOnSuccess);
					if (options.onResult) await options.onResult({ ...event, form: this });
					// values live in the state, so don't let the DOM reset overwrite them
					else await event.update({ reset: false });
				} finally {
					this.isSubmitting = false;
				}
			};
		});

	/** Resolves to `true` when validation passed and `submitFunction` returned no errors */
	submit = async (
		submitFunction: (data: FormOutput<T>) => Promise<SubmitErrors<T> | void>,
		options: SubmitOptions = {}
	): Promise<boolean> => {
		this.submitAttempted = true;
		const validationResult = await this.validate();
		if (!validationResult.success || !validationResult.output) {
			return false;
		}

		this.isSubmitting = true;
		try {
			const errors = await submitFunction(validationResult.output);
			this.#applyResult(errors ?? undefined, options.resetOnSuccess);
			return !errors;
		} finally {
			this.isSubmitting = false;
		}
	};

	setError = (error: string, path?: Path<T>) => {
		if (path) {
			this.fieldErrors[path] = [...(this.fieldErrors[path] ?? []), error];
		} else {
			this.formErrors = [...this.formErrors, error];
		}
	};

	#applyResult = (errors: SubmitErrors<T> | undefined, resetOnSuccess = false) => {
		if (errors) {
			this.formErrors = errors.formErrors ?? [];
			this.fieldErrors = errors.fieldErrors ?? {};
			return;
		}

		if (resetOnSuccess) {
			this.reset();
		} else {
			this.initialValues = $state.snapshot(this.values);
			this.#resetErrors();
			this.#resetTouchedFields();
		}
		this.#blurredFields = {};
		this.submitAttempted = false;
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
