# PostHog post-wizard report

The wizard has completed a deep integration of your SvelteKit project with PostHog analytics. Here's a summary of what was set up:

## Integration Summary

### Client-side Setup
- **PostHog initialization** via `src/hooks.client.ts` using the `init()` function
- **Automatic error tracking** with `captureException` via the `handleError` hook
- **Pageview tracking** in the root layout (`src/routes/+layout.svelte`)
- **Session replay configuration** in `svelte.config.js` (with `paths.relative: false`)

### Server-side Setup
- **PostHog Node.js singleton client** at `src/lib/server/posthog.ts`
- **Server-side error tracking** via `handleError` in `src/hooks.server.ts`

### Environment Variables
- `PUBLIC_POSTHOG_KEY` - Your PostHog project API key
- `PUBLIC_POSTHOG_HOST` - PostHog API host (https://us.i.posthog.com)

## Events Instrumented

| Event Name | Description | File |
|------------|-------------|------|
| `login_page_viewed` | User views the login page - top of authentication funnel | `src/routes/(login)/login/+page.svelte` |
| `login_google_clicked` | User initiates Google OAuth login flow | `src/lib/components/login/Login.svelte` |
| `login_email_clicked` | User clicks to show email login form | `src/lib/components/login/Login.svelte` |
| `login_email_submitted` | User submits their email for magic link login | `src/lib/components/login/Login.svelte` |
| `logout_clicked` | User initiates logout action | `src/lib/components/login/LogoutButton.svelte` |
| `checkout_initiated` | User initiates Stripe checkout session - key conversion event | `src/routes/stripe/checkout-session/+server.ts` |
| `payment_success_viewed` | User views payment success page - conversion completed | `src/routes/stripe/success/+page.svelte` |
| `error_page_viewed` | User encounters an error page - potential churn indicator | `src/routes/+error.svelte` |

## User Identification

Users are identified in PostHog when they:
- Submit their email for login (using email as the distinct ID)
- The `posthog.reset()` method is called on logout to properly separate sessions

## Next Steps

### Create Your Dashboard

To set up the "Analytics Basics" dashboard in PostHog:

1. **Go to PostHog**: https://us.posthog.com
2. **Navigate to Dashboards** → **New Dashboard**
3. **Name it**: "Analytics basics"

### Recommended Insights to Add

1. **Login Funnel** (Funnel insight)
   - Steps: `login_page_viewed` → `login_google_clicked` OR `login_email_clicked` → `login_email_submitted`
   - Track conversion through your authentication flow

2. **Checkout Conversion Funnel** (Funnel insight)
   - Steps: `checkout_initiated` → `payment_success_viewed`
   - Monitor your payment completion rate

3. **Error Rate Trend** (Trends insight)
   - Event: `error_page_viewed`
   - Group by: `status` property
   - Track error occurrences over time

4. **Login Method Breakdown** (Trends insight)
   - Events: `login_google_clicked`, `login_email_clicked`
   - Display as pie chart or bar chart
   - Understand user preferences for authentication

5. **User Retention** (Retention insight)
   - Starting event: `login_email_submitted` or `login_google_clicked`
   - Returning event: Any pageview
   - Measure how often users return after signing up

### Additional Resources

- [PostHog Dashboards Documentation](https://posthog.com/docs/product-analytics/dashboards)
- [Creating Funnels](https://posthog.com/docs/product-analytics/funnels)
- [Feature Flags](https://posthog.com/docs/feature-flags)
- [Session Replay](https://posthog.com/docs/session-replay)
