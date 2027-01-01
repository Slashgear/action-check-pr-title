"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_fs_1 = require("node:fs");
const run_1 = require("./run");
const { GITHUB_EVENT_NAME = "", GITHUB_EVENT_PATH } = process.env;
(0, run_1.run)({
    eventName: GITHUB_EVENT_NAME,
    payload: GITHUB_EVENT_PATH
        ? JSON.parse((0, node_fs_1.readFileSync)(GITHUB_EVENT_PATH, "utf8"))
        : {},
});
