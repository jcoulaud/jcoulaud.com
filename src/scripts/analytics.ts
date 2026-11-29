/**
 * PostHog, only when the build sets PUBLIC_POSTHOG_KEY. Without the key, the build leaves the library out.
 * It keeps no cookie and no local storage, so the site needs no consent banner.
 */
export async function analytics() {
  const key = import.meta.env.PUBLIC_POSTHOG_KEY;
  if (!key) return;
  const { default: posthog } = await import("posthog-js");
  posthog.init(key, {
    api_host: import.meta.env.PUBLIC_POSTHOG_HOST ?? "https://eu.i.posthog.com",
    persistence: "memory",
    person_profiles: "identified_only",
  });
}
