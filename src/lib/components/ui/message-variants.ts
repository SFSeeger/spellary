export type MessageVariant = 'info' | 'success' | 'warning' | 'error';

export const messageVariantClasses: Record<MessageVariant, string> = {
	info: 'border-l-plum',
	success: 'border-l-moss',
	warning: 'border-l-border-strong',
	error: 'border-l-danger'
};

export function messageRole(variant: MessageVariant): 'alert' | 'status' {
	return variant === 'error' ? 'alert' : 'status';
}
