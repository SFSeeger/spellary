const PAGE_TITLE = 'Spellary';

export const getTitle = (title?: string) => `${title ? `${title} - ` : ''}${PAGE_TITLE}`;
