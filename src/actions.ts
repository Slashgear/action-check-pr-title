/**
 * Minimal implementation of the workflow commands used by this action.
 * See https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands
 */

const escapeData = (value: string): string =>
  value.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");

/** Reads an input, which the runner exposes as an `INPUT_<NAME>` variable. */
export const getInput = (name: string): string =>
  (process.env[`INPUT_${name.toUpperCase()}`] ?? "").trim();

export const info = (message: string): void => {
  process.stdout.write(`${message}\n`);
};

/** Logs an error annotation and makes the step fail. */
export const setFailed = (message: string): void => {
  process.exitCode = 1;
  process.stdout.write(`::error::${escapeData(message)}\n`);
};
