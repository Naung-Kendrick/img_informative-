import { describe, it, expect } from 'vitest';
import { getSafeExternalUrl, sanitizeHtml, stripHtml } from '../sanitize';
import { getApiErrorMessage } from '../apiError';

describe('sanitize utilities', () => {
    it('getSafeExternalUrl permits http/https URLs and blocks unsafe schemes', () => {
        expect(getSafeExternalUrl('https://www.taanglandimmigration.org/news')).toBe('https://www.taanglandimmigration.org/news');
        expect(getSafeExternalUrl('http://localhost:5173')).toBe('http://localhost:5173/');
        expect(getSafeExternalUrl('javascript:alert(1)')).toBeNull();
        expect(getSafeExternalUrl('data:text/html,<script>alert(1)</script>')).toBeNull();
        expect(getSafeExternalUrl('#')).toBeNull();
        expect(getSafeExternalUrl('')).toBeNull();
    });

    it('sanitizeHtml removes script tags and dangerous event handlers', () => {
        const dirty = '<p onclick="alert(1)">Hello</p><script>evil()</script><a href="javascript:alert(2)">bad</a><a href="https://example.com">ok</a>';
        const clean = sanitizeHtml(dirty);
        expect(clean).toContain('<p>Hello</p>');
        expect(clean).toContain('href="https://example.com"');
        expect(clean).not.toContain('<script');
        expect(clean).not.toContain('onclick');
        expect(clean).not.toContain('javascript:');
    });

    it('stripHtml strips tags and truncates cleanly', () => {
        expect(stripHtml('<p>Hello&nbsp;<strong>World</strong></p>', 50)).toBe('Hello World');
        expect(stripHtml('<p>1234567890</p>', 5)).toBe('12345...');
    });

    it('getApiErrorMessage safely extracts error message from unknown errors', () => {
        expect(getApiErrorMessage({ data: { message: 'Invalid credentials' } }, 'Fallback')).toBe('Invalid credentials');
        expect(getApiErrorMessage(new Error('Network down'), 'Fallback')).toBe('Network down');
        expect(getApiErrorMessage(null, 'Fallback')).toBe('Fallback');
    });
});
