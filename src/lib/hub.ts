/**
 * Where HAVEN Hub, the clinic's internal app, lives. The clinic schedule and the
 * leadership board read its public, token-free endpoints from the browser.
 *
 * Hard-coded default rather than a required env var, deliberately. The old
 * Airtable vars were never set in the deploy workflow, so the schedule silently
 * showed its fallback in production for as long as it existed. A public URL is
 * not a secret, so the working value belongs in the source where it cannot be
 * forgotten; the env var stays as an override for pointing a preview build at
 * staging.
 */
export const HUB_ORIGIN =
  process.env.NEXT_PUBLIC_HAVEN_HUB_URL ?? "https://hub.havenfreeclinic.org";
