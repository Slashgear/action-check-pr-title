// oxlint-disable consistent-type-imports
import * as core from "@actions/core";
import type { context as githubContext } from "@actions/github";
import { Mock, beforeEach, describe, expect, it, vi } from "vitest";
import { run } from "../run";

vi.unmock("../run");
vi.mock("@actions/core", () => ({
  getInput: vi.fn<typeof core.getInput>(),
  info: vi.fn<typeof core.info>(),
  setFailed: vi.fn<typeof core.setFailed>(),
}));
// @ts-expect-error
vi.mock<typeof import("@actions/github")>("@actions/github", () => ({
  context: {
    eventName: "pull_request",
    payload: {
      pull_request: {
        title: "This is a pull request title",
      },
    },
  },
}));

type Context = typeof githubContext;

const mockInputValues = (vitestFn: Mock, mocks: unknown) => {
  vitestFn.mockImplementation((input: unknown) => {
    // @ts-ignore
      return { regexp: "", flags: "", helpMessage: "", ...mocks }[input];
  });
};

describe("run", () => {
  beforeEach(() => {
    vi.mocked(core.getInput).mockReset();
    vi.mocked(core.setFailed).mockReset();
  });

  it("should pass nicely if title match regexp", () => {
    mockInputValues(core.getInput as Mock, { regexp: "^[a-z ]+$", flags: "i" });
    run({
      eventName: "pull_request",
      payload: {
        pull_request: {
          title: "This is a pull request title",
        },
      },
    } as unknown as Context);
    expect(core.setFailed).not.toHaveBeenCalled();
  });

  describe("on failing", () => {
    let regexp: string;
    let pullRequestTitle;
    let context: Context;

    beforeEach(() => {
      regexp = String.raw`\d`;
      pullRequestTitle = "This is a pull request title";
      context = {
        eventName: "pull_request",
        payload: {
          pull_request: {
            number: 1,
            title: pullRequestTitle,
          },
        },
      } as unknown as Context;
    });

    it("should fails on regexp matching", () => {
      mockInputValues(core.getInput as Mock, { regexp });
      run(context);
      expect((core.setFailed as Mock).mock.calls[0][0]).toMatchSnapshot();
    });

    it("should fails on regexp matching with helper message if defined", () => {
      mockInputValues(core.getInput as Mock, {
        regexp,
        helpMessage: `Example of matching titles:
"[Example] example of title (US-6596)"
`,
      });
      run(context);
      expect((core.setFailed as Mock).mock.calls[0][0]).toMatchSnapshot();
    });
  });
});
