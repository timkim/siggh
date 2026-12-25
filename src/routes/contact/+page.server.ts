import { env } from 'cloudflare:workers';
import { fail } from '@sveltejs/kit';
import { formatInquiry, isSpam, readInquiry } from '#lib/inquiry.ts';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request }) => {
		const data = await request.formData();
		if (isSpam(data)) return { sent: true };

		const { values, errors } = readInquiry(data);
		if (Object.keys(errors).length) return fail(400, { values, errors });

		try {
			await env.EMAIL.send({
				from: { email: env.INQUIRY_FROM, name: 'SIG website' },
				to: env.INQUIRY_TO_OVERRIDE || env.INQUIRY_TO,
				replyTo: values.email,
				...formatInquiry(values)
			});
		} catch (error) {
			console.error('Inquiry email failed to send', error);
			return fail(502, { values, errors: {}, sendFailed: true });
		}
		return { sent: true };
	}
};
