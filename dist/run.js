"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.run = void 0;
const actions_1 = require("./actions");
const PULL_REQUEST_EVENTS = new Set(["pull_request", "pull_request_target"]);
const parseRegExp = () => {
    const regexp = (0, actions_1.getInput)("regexp");
    const flags = (0, actions_1.getInput)("flags");
    try {
        return new RegExp(regexp, flags);
    }
    catch (error) {
        (0, actions_1.setFailed)(`Invalid "regexp" or "flags" input: ${error instanceof Error ? error.message : String(error)}`);
    }
};
const run = ({ eventName, payload }) => {
    (0, actions_1.info)(`Event name: ${eventName}`);
    if (eventName === "merge_group") {
        (0, actions_1.info)("Merge queue events have no pull request title: the title is checked on the pull request itself.");
        return;
    }
    if (!PULL_REQUEST_EVENTS.has(eventName)) {
        (0, actions_1.setFailed)(`Invalid event: ${eventName}, it should be used on pull_request, pull_request_target or merge_group`);
        return;
    }
    const title = payload.pull_request?.title;
    if (title === undefined) {
        (0, actions_1.setFailed)("No pull request title found in the event payload");
        return;
    }
    (0, actions_1.info)(`Pull Request title: "${title}"`);
    const regex = parseRegExp();
    if (!regex || regex.test(title)) {
        return;
    }
    (0, actions_1.setFailed)(`Pull Request title "${title}" failed to pass match regexp - ${regex}\n${(0, actions_1.getInput)("helpMessage")}`);
};
exports.run = run;
