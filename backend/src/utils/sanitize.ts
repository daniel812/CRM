import sanitizeHtml from 'sanitize-html';

export const sanitizeText = (value: string): string =>
  sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} }).trim();
