import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { run } from "../run";

const title = "This is a pull request title";
const pullRequest = (eventName = "pull_request") => ({
  eventName,
  payload: { pull_request: { title } },
});

const setInputs = (inputs: { regexp?: string; flags?: string; helpMessage?: string }) => {
  vi.stubEnv("INPUT_REGEXP", inputs.regexp ?? ".+");
  vi.stubEnv("INPUT_FLAGS", inputs.flags ?? "");
  vi.stubEnv("INPUT_HELPMESSAGE", inputs.helpMessage ?? "");
};

describe("run", () => {
  let output = "";

  beforeEach(() => {
    output = "";
    process.exitCode = undefined;
    vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
      output += String(chunk);
      return true;
    });
  });

  afterEach(() => {
    process.exitCode = undefined;
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it.each(["pull_request", "pull_request_target"])("should pass if title matches on %s", (event) => {
    setInputs({ flags: "i", regexp: "^[a-z ]+$" });
    run(pullRequest(event));
    expect(process.exitCode).toBeUndefined();
    expect(output).not.toContain("::error::");
  });

  it("should fail if title does not match", () => {
    setInputs({ regexp: String.raw`\d` });
    run(pullRequest());
    expect(process.exitCode).toBe(1);
    expect(output).toMatchSnapshot();
  });

  it("should add the help message to the error", () => {
    setInputs({
      helpMessage: `Example of matching titles:
"[Example] 100% valid title (US-6596)"
`,
      regexp: String.raw`\d`,
    });
    run(pullRequest());
    expect(process.exitCode).toBe(1);
    expect(output).toMatchSnapshot();
  });

  it.each([
    { flags: "", regexp: "(feat|fix): .++" },
    { flags: "z", regexp: ".+" },
  ])("should report an invalid regexp: /$regexp/$flags", (inputs) => {
    setInputs(inputs);
    run(pullRequest());
    expect(process.exitCode).toBe(1);
    expect(output).toContain('::error::Invalid "regexp" or "flags" input: ');
  });

  it("should pass without checking a title on merge_group", () => {
    setInputs({ regexp: String.raw`\d` });
    run({ eventName: "merge_group", payload: {} });
    expect(process.exitCode).toBeUndefined();
  });

  it("should fail on unsupported events", () => {
    setInputs({});
    run({ eventName: "push", payload: {} });
    expect(process.exitCode).toBe(1);
    expect(output).toContain("::error::Invalid event: push");
  });

  it("should fail if the payload has no title", () => {
    setInputs({});
    run({ eventName: "pull_request", payload: {} });
    expect(process.exitCode).toBe(1);
  });
});
