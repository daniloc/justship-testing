import { json, type RequestEvent } from '@sveltejs/kit';
import { stripeClient } from '../stripe';
import { getPostHogClient } from '$lib/server/posthog';

export async function POST(event: RequestEvent): Promise<Response> {
	const data = await event.request.json();
	const priceId = data.priceId;
	const posthog = getPostHogClient();

	// Get distinct ID from user session if available
	const distinctId = event.locals.user?.id ?? 'anonymous';

	if (typeof data.priceId !== 'string') {
		return json({
			status: 400,
			error: {
				message: 'priceId is required'
			}
		});
	}

	try {
		const session = await stripeClient.checkout.sessions.create({
			mode: 'subscription',
			payment_method_types: ['card'],
			line_items: [
				{
					price: priceId,
					quantity: 1
				}
			],

			success_url: `${event.url.origin}/?sessionId={CHECKOUT_SESSION_ID}`,
			cancel_url: `${event.url.origin}`
		});
		if (!session.url) {
			throw new Error('No session URL');
		}

		// Track checkout initiated - key conversion event
		posthog.capture({
			distinctId,
			event: 'checkout_initiated',
			properties: {
				price_id: priceId,
				checkout_session_id: session.id,
				mode: 'subscription'
			}
		});

		// go to checkout session url in frontend to complete the payment
		// serverside redirect to strip give a cors error
		return json({ url: session.url });
	} catch (error) {
		console.error(error);

		// Track checkout error
		posthog.capture({
			distinctId,
			event: 'checkout_error',
			properties: {
				price_id: priceId,
				error: error instanceof Error ? error.message : String(error)
			}
		});

		return json({
			status: 500,
			error
		});
	}
}
