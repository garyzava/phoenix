<h1 align="center" style="border-bottom: none">
    <div>
        <a href="https://phoenix.arize.com/?utm_medium=github&utm_content=header_img&utm_campaign=phoenix-config">
            <picture>
                <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Arize-ai/phoenix-assets/refs/heads/main/logos/Phoenix/phoenix.svg">
                <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/Arize-ai/phoenix-assets/refs/heads/main/logos/Phoenix/phoenix-white.svg">
                <img alt="Arize Phoenix logo" src="https://raw.githubusercontent.com/Arize-ai/phoenix-assets/refs/heads/main/logos/Phoenix/phoenix.svg" width="100" />
            </picture>
        </a>
        <br>
        @arizeai/phoenix-config
    </div>
</h1>

<p align="center">
    <a href="https://www.npmjs.com/package/@arizeai/phoenix-config">
        <img src="https://img.shields.io/npm/v/%40arizeai%2Fphoenix-config" alt="NPM Version">
    </a>
    <a href="https://arize-ai.github.io/phoenix/">
        <img src="https://img.shields.io/badge/docs-blue?logo=typescript&logoColor=white" alt="Documentation">
    </a>
</p>

Shared configuration parsing utilities used across `@arizeai/phoenix-otel` and `@arizeai/phoenix-client`. Provides typed helpers for reading Phoenix environment variables.

## Installation

```bash
npm install @arizeai/phoenix-config
```

## Environment Variables

| Variable                                 | Constant                                     | Description                                                  |
| ---------------------------------------- | -------------------------------------------- | ------------------------------------------------------------ |
| `PHOENIX_HOST`                           | `ENV_PHOENIX_HOST`                           | Phoenix server host URL (e.g. `http://localhost:6006`)       |
| `PHOENIX_API_KEY`                        | `ENV_PHOENIX_API_KEY`                        | API key for Phoenix authentication                           |
| `PHOENIX_CLIENT_HEADERS`                 | `ENV_PHOENIX_CLIENT_HEADERS`                 | JSON-encoded custom headers for client requests              |
| `PHOENIX_COLLECTOR_ENDPOINT`             | `ENV_PHOENIX_COLLECTOR_ENDPOINT`             | OTel collector endpoint URL                                  |
| `PHOENIX_PORT`                           | `ENV_PHOENIX_PORT`                           | Phoenix HTTP port (integer)                                  |
| `PHOENIX_GRPC_PORT`                      | `ENV_PHOENIX_GRPC_PORT`                      | Phoenix gRPC port for OpenTelemetry (integer)                |
| `PHOENIX_PROJECT`                        | `ENV_PHOENIX_PROJECT`                        | Default project name for project-scoped operations           |
| `PHOENIX_LOG_LEVEL`                      | `ENV_PHOENIX_LOG_LEVEL`                      | Log verbosity: `debug`, `info`, `warn`, `error`, or `silent` |
| `PHOENIX_TEST_DRY_RUN`                   | `ENV_PHOENIX_TEST_DRY_RUN`                   | Run Phoenix eval tests locally without syncing to Phoenix    |
| `PHOENIX_TEST_REPETITIONS`               | `ENV_PHOENIX_TEST_REPETITIONS`               | Default repetition count for Phoenix eval tests              |
| `PHOENIX_TEST_REPORTER`                  | `ENV_PHOENIX_TEST_REPORTER`                  | Phoenix eval test reporter mode                              |
| `PHOENIX_TEST_VERBOSE`                   | `ENV_PHOENIX_TEST_VERBOSE`                   | Enable verbose Phoenix eval test reporter output             |
| `PHOENIX_TEST_REPORTER_MAX_ROWS`         | `ENV_PHOENIX_TEST_REPORTER_MAX_ROWS`         | Max rows displayed by the Phoenix eval test reporter         |
| `PHOENIX_TEST_COLOR`                     | `ENV_PHOENIX_TEST_COLOR`                     | Force Phoenix eval test reporter color on or off             |
| `PHOENIX_TEST_REPORT_DIR`                | `ENV_PHOENIX_TEST_REPORT_DIR`                | Directory for Phoenix eval test summary artifacts            |
| `PHOENIX_ENVIRONMENT`                    | `ENV_PHOENIX_ENVIRONMENT`                    | Experiment environment metadata                              |
| `PHOENIX_CLI_DANGEROUSLY_ENABLE_DELETES` | `ENV_PHOENIX_CLI_DANGEROUSLY_ENABLE_DELETES` | Enable dangerous Phoenix CLI delete commands                 |
| `PHOENIX_EDITOR`                         | `ENV_PHOENIX_EDITOR`                         | Preferred editor for Phoenix CLI edit commands               |

## Usage

### Reading All Configuration

```typescript
import { getEnvironmentConfig } from "@arizeai/phoenix-config";

const config = getEnvironmentConfig();
// Returns a typed object with all recognized Phoenix env vars:
// {
//   PHOENIX_HOST: "http://localhost:6006",
//   PHOENIX_API_KEY: "my-key",
//   PHOENIX_CLIENT_HEADERS: { "X-Custom": "value" },
//   PHOENIX_COLLECTOR_ENDPOINT: "http://localhost:6006",
//   PHOENIX_PORT: 6006,
//   PHOENIX_GRPC_PORT: 4317,
//   PHOENIX_LOG_LEVEL: "info",
//   PHOENIX_PROJECT: "my-project",
// }
```

### Reading Individual Values

```typescript
import {
  getStrFromEnvironment,
  getIntFromEnvironment,
  getHeadersFromEnvironment,
  isTruthyFlag,
  ENV_PHOENIX_HOST,
  ENV_PHOENIX_PORT,
  ENV_PHOENIX_CLIENT_HEADERS,
  ENV_PHOENIX_TEST_DRY_RUN,
} from "@arizeai/phoenix-config";

// Read a string environment variable
const host = getStrFromEnvironment(ENV_PHOENIX_HOST);
// Returns "http://localhost:6006" or undefined

// Read an integer environment variable
const port = getIntFromEnvironment(ENV_PHOENIX_PORT);
// Returns 6006 or undefined

// Read and parse a JSON-encoded headers object
const headers = getHeadersFromEnvironment(ENV_PHOENIX_CLIENT_HEADERS);
// Returns { "Authorization": "Bearer token" } or undefined

// Read a boolean-like string flag
const isDryRun = isTruthyFlag(process.env[ENV_PHOENIX_TEST_DRY_RUN]);
// Returns true for "true", "1", "on", or "yes" in any casing
```

### Using Constants

```typescript
import {
  ENV_PHOENIX_HOST,
  ENV_PHOENIX_API_KEY,
  ENV_PHOENIX_CLIENT_HEADERS,
  ENV_PHOENIX_COLLECTOR_ENDPOINT,
  ENV_PHOENIX_PORT,
  ENV_PHOENIX_GRPC_PORT,
  ENV_PHOENIX_PROJECT,
  ENV_PHOENIX_LOG_LEVEL,
  ENV_PHOENIX_TEST_DRY_RUN,
} from "@arizeai/phoenix-config";

// Use constants instead of raw strings to avoid typos
const apiKey = process.env[ENV_PHOENIX_API_KEY];
```

## Types

```typescript
import type { EnvironmentConfig } from "@arizeai/phoenix-config";
// Inferred return type of getEnvironmentConfig()
```

## Community

Join our community to connect with thousands of AI builders:

- 🌍 Join our [Slack community](https://join.slack.com/t/arize-ai/shared_invite/zt-3r07iavnk-ammtATWSlF0pSrd1DsMW7g).
- 📚 Read the [Phoenix documentation](https://arize.com/docs/phoenix).
- 💡 Ask questions and provide feedback in the _#phoenix-support_ channel.
- 🌟 Leave a star on our [GitHub](https://github.com/Arize-ai/phoenix).
- 🐞 Report bugs with [GitHub Issues](https://github.com/Arize-ai/phoenix/issues).
- 𝕏 Follow us on [𝕏](https://twitter.com/ArizePhoenix).
- 💼 Follow us on [LinkedIn](https://www.linkedin.com/showcase/113218220).
