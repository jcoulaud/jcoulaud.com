interface ImportMetaEnv {
  /** PostHog project key. Without it, the build leaves analytics out. */
  readonly PUBLIC_POSTHOG_KEY?: string;
  /** PostHog ingestion host. Defaults to the EU cloud. */
  readonly PUBLIC_POSTHOG_HOST?: string;
}
