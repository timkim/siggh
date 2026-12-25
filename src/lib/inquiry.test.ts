import { describe, expect, it } from 'vitest';
import { formatInquiry, isSpam, readInquiry } from './inquiry.ts';

const form = (fields: Record<string, string>) => {
	const data = new FormData();
	for (const [key, value] of Object.entries(fields)) data.set(key, value);
	return data;
};
const valid = { name: 'Dana', email: 'dana@example.com', message: 'A card game' };

describe('readInquiry', () => {
	it('accepts the three required fields alone', () => {
		expect(readInquiry(form(valid)).errors).toEqual({});
	});
	it('reports every missing required field', () => {
		expect(Object.keys(readInquiry(form({})).errors).sort()).toEqual(['email', 'message', 'name']);
	});
	it.each(['dana', 'dana@example', 'a@b.com, c@d.com', 'x <a@b.com>'])('rejects %s', (email) => {
		expect(readInquiry(form({ ...valid, email })).errors.email).toBeTruthy();
	});
	it('rejects oversized messages', () => {
		expect(readInquiry(form({ ...valid, message: 'x'.repeat(5001) })).errors.message).toBeTruthy();
	});
});

describe('formatInquiry', () => {
	it('includes what was filled in and leaves out what was not', () => {
		const { values } = readInquiry(form({ ...valid, product: 'toys', quantity: '5,000' }));
		const { subject, text } = formatInquiry(values);
		expect(subject).toBe('Website inquiry: Toys, Dana');
		expect(text).toContain('Estimated annual quantity: 5,000');
		expect(text).not.toContain('Company:');
	});
	it('keeps line breaks out of the subject', () => {
		const { values } = readInquiry(form({ ...valid, company: 'Acme\r\nBcc: x@y.com' }));
		expect(formatInquiry(values).subject).not.toMatch(/[\r\n]/);
	});
});

it('flags a filled honeypot', () => {
	expect(isSpam(form(valid))).toBe(false);
	expect(isSpam(form({ ...valid, website: 'http://spam' }))).toBe(true);
});
