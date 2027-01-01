import * as v from 'valibot';

export const passwordRules = v.pipe(
	v.string(),
	v.trim(),
	v.minLength(8, 'Password must be at least 8 characters long'),
	v.regex(/[A-Z]/, 'Password must contain at least one uppercase letter'),
	v.regex(/[a-z]/, 'Password must contain at least one lowercase letter'),
	v.regex(/[0-9]/, 'Password must contain at least one number')
);

export const loginValidationSchema = v.object({
	email: v.pipe(v.string(), v.email(), v.trim()),
	password: v.string('Password is required')
});

export const signupValidationSchema = v.pipe(
	v.object({
		email: v.pipe(v.string(), v.email(), v.trim()),
		username: v.pipe(v.string(), v.trim(), v.minLength(3)),
		name: v.pipe(v.string(), v.trim(), v.minLength(3)),
		password: passwordRules,
		password2: v.string()
	}),
	v.forward(
		v.partialCheck(
			[['password'], ['password2']],
			({ password, password2 }) => password === password2,
			'Passwords do not match'
		),
		['password2']
	)
);

export const passwordResetSchema = v.pipe(
	v.object({
		password: passwordRules,
		password2: v.string()
	}),
	v.forward(
		v.partialCheck(
			[['password'], ['password2']],
			({ password, password2 }) => password === password2,
			'Passwords do not match'
		),
		['password2']
	)
);
