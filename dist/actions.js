"use strict";
/**
 * Minimal implementation of the workflow commands used by this action.
 * See https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.setFailed = exports.info = exports.getInput = void 0;
const escapeData = (value) => value.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");
/** Reads an input, which the runner exposes as an `INPUT_<NAME>` variable. */
const getInput = (name) => (process.env[`INPUT_${name.toUpperCase()}`] ?? "").trim();
exports.getInput = getInput;
const info = (message) => {
    process.stdout.write(`${message}\n`);
};
exports.info = info;
/** Logs an error annotation and makes the step fail. */
const setFailed = (message) => {
    process.exitCode = 1;
    process.stdout.write(`::error::${escapeData(message)}\n`);
};
exports.setFailed = setFailed;
