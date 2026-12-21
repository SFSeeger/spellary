import { expect, it } from 'vitest';
import { getTitle } from './get_title';

it('returns the correct title with a given string', () => {
	expect(getTitle('Home')).toBe('Home - Spellary');
});

it('returns the correct title without a given string', () => {
	expect(getTitle()).toBe('Spellary');
});
