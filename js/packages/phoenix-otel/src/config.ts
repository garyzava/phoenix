import {
  ENV_PHOENIX_API_KEY,
  ENV_PHOENIX_COLLECTOR_ENDPOINT,
  getStrFromEnvironment,
} from "@arizeai/phoenix-config";

/**
 * A utility function that gets the configured collector URL
 * @returns the URL for the phoenix collector endpoint if configured
 */
export function getEnvCollectorURL(): string | undefined {
  // TODO: support OTEL environment variables
  return getStrFromEnvironment(ENV_PHOENIX_COLLECTOR_ENDPOINT);
}

/**
 * Reads the Phoenix API key from the `PHOENIX_API_KEY` environment variable.
 *
 * @returns The API key if the environment variable is set, otherwise `undefined`.
 */
export function getEnvApiKey(): string | undefined {
  return getStrFromEnvironment(ENV_PHOENIX_API_KEY);
}
