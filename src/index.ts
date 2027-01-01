import { readFileSync } from "node:fs";
import { run } from "./run";

const { GITHUB_EVENT_NAME = "", GITHUB_EVENT_PATH } = process.env;

run({
  eventName: GITHUB_EVENT_NAME,
  payload: GITHUB_EVENT_PATH
    ? JSON.parse(readFileSync(GITHUB_EVENT_PATH, "utf8"))
    : {},
});
