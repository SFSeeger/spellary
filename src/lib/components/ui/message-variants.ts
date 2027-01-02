export type MessageVariant = 'info' | 'success' | 'warning' | 'error';

export const messageVariantClasses: Record<MessageVariant, string> = {
	info: 'border-l-info',
	success: 'border-l-success',
	warning: 'border-l-warning',
	error: 'border-l-error'
};

export function messageRole(variant: MessageVariant): 'alert' | 'status' {
	return variant === 'error' ? 'alert' : 'status';
}
