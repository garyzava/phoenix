/**
 * Environment variables shared across phoenix packages
 * @module
 */

import { isHeaders } from "./types";

/**
 * Environment variable name for the Phoenix HTTP port.
 * @example
 * process.env[ENV_PHOENIX_PORT] = "6006";
 */
export const ENV_PHOENIX_PORT = "PHOENIX_PORT";

/**
 * Environment variable name for the Phoenix gRPC port (used for OpenTelemetry).
 * @example
 * process.env[ENV_PHOENIX_GRPC_PORT] = "4317";
 */
export const ENV_PHOENIX_GRPC_PORT = "PHOENIX_GRPC_PORT";

/**
 * Environment variable name for the Phoenix host address.
 * @example
 * process.env[ENV_PHOENIX_HOST] = "http://localhost:6006";
 */
export const ENV_PHOENIX_HOST = "PHOENIX_HOST";

/**
 * Environment variable name for custom headers to include in Phoenix client requests.
 * The value should be a JSON-encoded object with string keys and string values.
 * @example
 * process.env[ENV_PHOENIX_CLIENT_HEADERS] = '{"X-Custom-Header": "value"}';
 */
export const ENV_PHOENIX_CLIENT_HEADERS = "PHOENIX_CLIENT_HEADERS";

/**
 * Environment variable name for the Phoenix collector endpoint (used for tracing).
 * @example
 * process.env[ENV_PHOENIX_COLLECTOR_ENDPOINT] = "http://localhost:6006";
 */
export const ENV_PHOENIX_COLLECTOR_ENDPOINT = "PHOENIX_COLLECTOR_ENDPOINT";

/**
 * Environment variable name for the Phoenix API key (used for authentication).
 * @example
 * process.env[ENV_PHOENIX_API_KEY] = "your-api-key";
 */
export const ENV_PHOENIX_API_KEY = "PHOENIX_API_KEY";

/**
 * Environment variable name for the Phoenix log level.
 * Controls the verbosity of Phoenix client logging.
 * Valid values: "debug" | "info" | "warn" | "error" | "silent"
 * @example
 * process.env[ENV_PHOENIX_LOG_LEVEL] = "debug";
 */
export const ENV_PHOENIX_LOG_LEVEL = "PHOENIX_LOG_LEVEL";

/**
 * Environment variable name for the default Phoenix project.
 * When set, project-scoped operations use this project unless overridden.
 * @example
 * process.env[ENV_PHOENIX_PROJECT] = "my-project";
 */
export const ENV_PHOENIX_PROJECT = "PHOENIX_PROJECT";

/**
 * Environment variable name for dry-running Phoenix eval tests.
 * When set to a truthy flag value, test suites run locally without syncing
 * datasets, experiments, runs, or annotations to Phoenix.
 * @example
 * process.env[ENV_PHOENIX_TEST_DRY_RUN] = "true";
 */
export const ENV_PHOENIX_TEST_DRY_RUN = "PHOENIX_TEST_DRY_RUN";

/**
 * Environment variable name for the default repetition count used by Phoenix
 * eval tests.
 * @example
 * process.env[ENV_PHOENIX_TEST_REPETITIONS] = "3";
 */
export const ENV_PHOENIX_TEST_REPETITIONS = "PHOENIX_TEST_REPETITIONS";

/**
 * Environment variable name for Phoenix test reporter mode.
 * @example
 * process.env[ENV_PHOENIX_TEST_REPORTER] = "verbose";
 */
export const ENV_PHOENIX_TEST_REPORTER = "PHOENIX_TEST_REPORTER";

/**
 * Environment variable name for enabling verbose Phoenix test reporter output.
 * @example
 * process.env[ENV_PHOENIX_TEST_VERBOSE] = "1";
 */
export const ENV_PHOENIX_TEST_VERBOSE = "PHOENIX_TEST_VERBOSE";

/**
 * Environment variable name for limiting Phoenix test reporter rows.
 * @example
 * process.env[ENV_PHOENIX_TEST_REPORTER_MAX_ROWS] = "25";
 */
export const ENV_PHOENIX_TEST_REPORTER_MAX_ROWS =
  "PHOENIX_TEST_REPORTER_MAX_ROWS";

/**
 * Environment variable name for forcing Phoenix test reporter color.
 * @example
 * process.env[ENV_PHOENIX_TEST_COLOR] = "true";
 */
export const ENV_PHOENIX_TEST_COLOR = "PHOENIX_TEST_COLOR";

/**
 * Environment variable name for the Phoenix test summary artifact directory.
 * @example
 * process.env[ENV_PHOENIX_TEST_REPORT_DIR] = "/tmp/phoenix-test-reports";
 */
export const ENV_PHOENIX_TEST_REPORT_DIR = "PHOENIX_TEST_REPORT_DIR";

/**
 * Environment variable name for Phoenix experiment environment metadata.
 * @example
 * process.env[ENV_PHOENIX_ENVIRONMENT] = "staging";
 */
export const ENV_PHOENIX_ENVIRONMENT = "PHOENIX_ENVIRONMENT";

/**
 * Environment variable name for allowing dangerous Phoenix CLI delete commands.
 * @example
 * process.env[ENV_PHOENIX_CLI_DANGEROUSLY_ENABLE_DELETES] = "true";
 */
export const ENV_PHOENIX_CLI_DANGEROUSLY_ENABLE_DELETES =
  "PHOENIX_CLI_DANGEROUSLY_ENABLE_DELETES";

/**
 * Environment variable name for the preferred editor used by Phoenix CLI
 * interactive edit commands.
 * @example
 * process.env[ENV_PHOENIX_EDITOR] = "code --wait";
 */
export const ENV_PHOENIX_EDITOR = "PHOENIX_EDITOR";

/**
 * Generic environment variable name used as a fallback for experiment
 * environment metadata.
 * @example
 * process.env[ENV_ENVIRONMENT] = "staging";
 */
export const ENV_ENVIRONMENT = "ENVIRONMENT";

/**
 * Node.js environment variable name used as a fallback for experiment
 * environment metadata.
 * @example
 * process.env[ENV_NODE_ENV] = "test";
 */
export const ENV_NODE_ENV = "NODE_ENV";

/**
 * Generic editor environment variable name used as a fallback by Phoenix CLI
 * interactive edit commands.
 * @example
 * process.env[ENV_EDITOR] = "vi";
 */
export const ENV_EDITOR = "EDITOR";

const TRUTHY_FLAG_VALUES = new Set(["true", "1", "on", "yes"]);
const FALSY_FLAG_VALUES = new Set(["false", "0", "off", "no"]);

/**
 * Returns true when a string environment flag is enabled.
 *
 * Accepted truthy values are case-insensitive: "true", "1", "on", and "yes".
 */
export function isTruthyFlag(value: string | undefined): boolean {
  return TRUTHY_FLAG_VALUES.has((value ?? "").toLowerCase());
}

/**
 * Returns true when a string environment flag is disabled.
 *
 * Accepted falsy values are case-insensitive: "false", "0", "off", and "no".
 */
export function isFalsyFlag(value: string | undefined): boolean {
  return FALSY_FLAG_VALUES.has((value ?? "").toLowerCase());
}

/**
 * Retrieves an integer value from an environment variable.
 *
 * @param envKey - The name of the environment variable to read
 * @returns The parsed integer value, or `undefined` if the variable is not set, empty, or not a valid integer
 *
 * @example
 * const port = getIntFromEnvironment("PHOENIX_PORT");
 * // Returns 6006 if PHOENIX_PORT="6006", undefined otherwise
 */
export function getIntFromEnvironment(envKey: string) {
  const value = process.env[envKey];
  if (!value) {
    return;
  }
  const parsed = parseInt(value);
  if (Number.isNaN(parsed)) {
    return;
  }
  return parsed;
}

/**
 * Retrieves a string value from an environment variable.
 *
 * @param envKey - The name of the environment variable to read
 * @returns The string value, or `undefined` if the variable is not set
 *
 * @example
 * const host = getStrFromEnvironment("PHOENIX_HOST");
 * // Returns "http://localhost:6006" if PHOENIX_HOST="http://localhost:6006"
 */
export function getStrFromEnvironment(envKey: string) {
  return process.env[envKey];
}

/**
 * Retrieves and parses a JSON-encoded headers object from an environment variable.
 *
 * @param envKey - The name of the environment variable to read
 * @returns A parsed headers object (`Record<string, string>`), or `undefined` if:
 *   - The variable is not set or empty
 *   - The value is not valid JSON
 *   - The parsed value is not a valid headers object (all values must be strings)
 *
 * @example
 * // With PHOENIX_CLIENT_HEADERS='{"Authorization": "Bearer token"}'
 * const headers = getHeadersFromEnvironment("PHOENIX_CLIENT_HEADERS");
 * // Returns { Authorization: "Bearer token" }
 */
export function getHeadersFromEnvironment(envKey: string) {
  const value = process.env[envKey];
  if (!value) {
    return undefined;
  }
  try {
    const parsed = JSON.parse(value);
    if (!isHeaders(parsed)) {
      return;
    }
    return parsed;
  } catch {
    return;
  }
}

/**
 * Retrieves all Phoenix configuration values from environment variables.
 *
 * This function reads and parses all recognized Phoenix environment variables,
 * returning them as a typed configuration object.
 *
 * @returns An object containing all Phoenix environment configuration values.
 *   Values are `undefined` if the corresponding environment variable is not set.
 *
 * @example
 * const config = getEnvironmentConfig();
 * // Returns:
 * // {
 * //   PHOENIX_PORT: 6006,
 * //   PHOENIX_GRPC_PORT: 4317,
 * //   PHOENIX_HOST: "http://localhost:6006",
 * //   PHOENIX_CLIENT_HEADERS: { "X-Custom": "header" },
 * //   PHOENIX_COLLECTOR_ENDPOINT: "http://localhost:6006",
 * //   PHOENIX_API_KEY: "api-key",
 * //   PHOENIX_LOG_LEVEL: "info",
 * //   PHOENIX_PROJECT: "my-project"
 * // }
 */
export function getEnvironmentConfig() {
  return {
    [ENV_PHOENIX_PORT]: getIntFromEnvironment(ENV_PHOENIX_PORT),
    [ENV_PHOENIX_GRPC_PORT]: getIntFromEnvironment(ENV_PHOENIX_GRPC_PORT),
    [ENV_PHOENIX_HOST]: getStrFromEnvironment(ENV_PHOENIX_HOST),
    [ENV_PHOENIX_CLIENT_HEADERS]: getHeadersFromEnvironment(
      ENV_PHOENIX_CLIENT_HEADERS
    ),
    [ENV_PHOENIX_COLLECTOR_ENDPOINT]: getStrFromEnvironment(
      ENV_PHOENIX_COLLECTOR_ENDPOINT
    ),
    [ENV_PHOENIX_API_KEY]: getStrFromEnvironment(ENV_PHOENIX_API_KEY),
    [ENV_PHOENIX_LOG_LEVEL]: getStrFromEnvironment(ENV_PHOENIX_LOG_LEVEL),
    [ENV_PHOENIX_PROJECT]: getStrFromEnvironment(ENV_PHOENIX_PROJECT),
  };
}

/**
 * Type representing the Phoenix environment configuration object.
 * Inferred from the return type of {@link getEnvironmentConfig}.
 */
export type EnvironmentConfig = ReturnType<typeof getEnvironmentConfig>;
