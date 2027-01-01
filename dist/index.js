/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	/* webpack/runtime/compat */
/******/ 	
/******/ 	if (typeof __nccwpck_require__ !== 'undefined') __nccwpck_require__.ab = __dirname + "/";
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};

;// CONCATENATED MODULE: external "node:fs"
const external_node_fs_namespaceObject = require("node:fs");
;// CONCATENATED MODULE: ./lib/actions.js
/**
 * Minimal implementation of the workflow commands used by this action.
 * See https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands
 */
const escapeData = (value) => value.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");
/** Reads an input, which the runner exposes as an `INPUT_<NAME>` variable. */
const getInput = (name) => (process.env[`INPUT_${name.toUpperCase()}`] ?? "").trim();
const info = (message) => {
    process.stdout.write(`${message}\n`);
};
/** Logs an error annotation and makes the step fail. */
const setFailed = (message) => {
    process.exitCode = 1;
    process.stdout.write(`::error::${escapeData(message)}\n`);
};

;// CONCATENATED MODULE: ./lib/run.js

const PULL_REQUEST_EVENTS = new Set(["pull_request", "pull_request_target"]);
const parseRegExp = () => {
    const regexp = getInput("regexp");
    const flags = getInput("flags");
    try {
        return new RegExp(regexp, flags);
    }
    catch (error) {
        setFailed(`Invalid "regexp" or "flags" input: ${error instanceof Error ? error.message : String(error)}`);
    }
};
const run = ({ eventName, payload }) => {
    info(`Event name: ${eventName}`);
    if (eventName === "merge_group") {
        info("Merge queue events have no pull request title: the title is checked on the pull request itself.");
        return;
    }
    if (!PULL_REQUEST_EVENTS.has(eventName)) {
        setFailed(`Invalid event: ${eventName}, it should be used on pull_request, pull_request_target or merge_group`);
        return;
    }
    const title = payload.pull_request?.title;
    if (title === undefined) {
        setFailed("No pull request title found in the event payload");
        return;
    }
    info(`Pull Request title: "${title}"`);
    const regex = parseRegExp();
    if (!regex || regex.test(title)) {
        return;
    }
    setFailed(`Pull Request title "${title}" failed to pass match regexp - ${regex}\n${getInput("helpMessage")}`);
};

;// CONCATENATED MODULE: ./lib/index.js


const { GITHUB_EVENT_NAME = "", GITHUB_EVENT_PATH } = process.env;
run({
    eventName: GITHUB_EVENT_NAME,
    payload: GITHUB_EVENT_PATH
        ? JSON.parse((0,external_node_fs_namespaceObject.readFileSync)(GITHUB_EVENT_PATH, "utf8"))
        : {},
});

module.exports = __webpack_exports__;
/******/ })()
;