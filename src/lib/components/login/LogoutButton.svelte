<script>
	import { enhance } from '$app/forms';
	import { LogOut } from 'lucide-svelte';
	import { Button } from '$lib/components/ui/button';
	import { browser } from '$app/environment';
	import posthog from 'posthog-js';

	function handleLogoutClick() {
		// Track logout event and reset PostHog user
		if (browser) {
			posthog.capture('logout_clicked');
			posthog.reset();
		}
	}
</script>

<form method="post" class="ml-auto" action="/login?/signout" use:enhance>
	<Button type="submit" variant="outline" onclick={handleLogoutClick}>
		<div class="flex items-center text-red-500">
			<LogOut class="mr-2 h-4 w-4" />
			<span>Log out</span>
		</div>
	</Button>
</form>
