import { products } from './content.ts';

const LIMITS = {
	name: 120,
	email: 200,
	company: 160,
	product: 40,
	message: 5000,
	material: 200,
	quantity: 60,
	drawings: 3
} as const;

type Field = keyof typeof LIMITS;
export type InquiryValues = Record<Field, string>;
export type InquiryErrors = Partial<Record<Field, string>>;

/** Hidden from people. Bots that fill in every field give themselves away. */
export const HONEYPOT = 'website';

export const isSpam = (data: FormData) => Boolean(data.get(HONEYPOT));

export function readInquiry(data: FormData): { values: InquiryValues; errors: InquiryErrors } {
	const values = Object.fromEntries(
		Object.keys(LIMITS).map((field) => {
			const raw = data.get(field);
			return [field, typeof raw === 'string' ? raw.trim() : ''];
		})
	) as InquiryValues;

	const errors: InquiryErrors = {};
	for (const field of Object.keys(LIMITS) as Field[]) {
		if (values[field].length > LIMITS[field])
			errors[field] = `Please keep this under ${LIMITS[field]} characters.`;
	}
	if (!values.name) errors.name = 'Enter your name.';
	if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(values.email))
		errors.email = 'Enter an email address like name@company.com.';
	if (!values.message) errors.message = 'Tell us a little about what you want made.';

	return { values, errors };
}

const oneLine = (text: string) => text.replace(/[\p{Cc}\s]+/gu, ' ').trim();

export function formatInquiry(values: InquiryValues) {
	const product = products.find((p) => p.id === values.product)?.name ?? 'Not specified';
	const drawings = { yes: 'Yes', no: 'Not yet' }[values.drawings] ?? '';

	const rows = [
		['Name', values.name],
		['Email', values.email],
		['Company', values.company],
		['Product', product],
		['Main material', values.material],
		['Estimated annual quantity', values.quantity],
		['Drawings or specs ready', drawings]
	].filter(([, value]) => value);

	return {
		subject: oneLine(`Website inquiry: ${product}, ${values.company || values.name}`).slice(0, 200),
		text: [
			...rows.map(([label, value]) => `${label}: ${oneLine(value)}`),
			'',
			values.message,
			'',
			'Sent from the inquiry form on siggh.us. Reply to this email to answer the customer.'
		].join('\n')
	};
}
