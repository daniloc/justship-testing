<script lang="ts">
	import { browser } from '$app/environment';
	import { onMount } from 'svelte';
	import posthog from 'posthog-js';
	import { page } from '$app/stores';

	// Track payment success page view - conversion completed
	onMount(() => {
		if (browser) {
			const sessionId = $page.url.searchParams.get('sessionId');
			posthog.capture('payment_success_viewed', {
				checkout_session_id: sessionId
			});
		}
	});
</script>

<div>Payment successful!</div>
