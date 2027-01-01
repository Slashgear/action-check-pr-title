import { getInput, info, setFailed } from "./actions";

export interface Context {
  eventName: string;
  payload: { pull_request?: { title?: string } };
}

const PULL_REQUEST_EVENTS = new Set(["pull_request", "pull_request_target"]);

const parseRegExp = (): RegExp | undefined => {
  const regexp = getInput("regexp");
  const flags = getInput("flags");
  try {
    return new RegExp(regexp, flags);
  } catch (error) {
    setFailed(
      `Invalid "regexp" or "flags" input: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
};

export const run = ({ eventName, payload }: Context): void => {
  info(`Event name: ${eventName}`);

  if (eventName === "merge_group") {
    info(
      "Merge queue events have no pull request title: the title is checked on the pull request itself.",
    );
    return;
  }

  if (!PULL_REQUEST_EVENTS.has(eventName)) {
    setFailed(
      `Invalid event: ${eventName}, it should be used on pull_request, pull_request_target or merge_group`,
    );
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

  setFailed(
    `Pull Request title "${title}" failed to pass match regexp - ${regex}\n${getInput("helpMessage")}`,
  );
};
