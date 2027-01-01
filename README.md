<h1 align="center">Welcome to action-check-pr-title 👋</h1>
<p>
  <a href="https://github.com/Slashgear/action-check-pr-title/blob/main/LICENSE" target="_blank">
    <img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-yellow.svg" />
  </a>
  <a href="https://github.com/Slashgear/action-check-pr-title/actions/workflows/ci.yml" target="_blank">
    <img alt="Continuous Integration" src="https://github.com/Slashgear/action-check-pr-title/actions/workflows/ci.yml/badge.svg" />
  </a>
</p>

> Github action to check Pull Request title based on JS Regexp
>
> This action is really simple: it reads the title from the event that triggered your workflow
> No need to install anything on your runner to use it.
> Simple, fast, reliable 🎉

## Usage

This action checks the title of a pull request against a regular expression. It needs no checkout and no token permission.

### Default usage

```yaml
name: Check pull request title

on:
  pull_request:
    types: [opened, edited, reopened, synchronize]

permissions: {}

jobs:
  check-title:
    runs-on: ubuntu-latest
    steps:
      - uses: Slashgear/action-check-pr-title@v6
        with:
          regexp: "([a-z])+" # Regex the title should match.
```

> [!IMPORTANT]
> Keep the `edited` type. Without it, GitHub does not run the workflow again when the title is corrected. Re-running a failed job is not enough, because GitHub replays the original event with the old title.

### Customize Regexp

```yaml
steps:
  - uses: Slashgear/action-check-pr-title@v6
    with:
      regexp: "([a-z])+" # Regex the title should match.
      flags: "i" # Flags to add to the regexp
```

### Add helper message

```yaml
steps:
  - uses: Slashgear/action-check-pr-title@v6
    with:
      regexp: "(feat|fix|docs): .+" # Regex the title should match.
      helpMessage: "Example: 'feat: example of title'"
```

### Inputs

| Input         | Description                                     | Default |
| ------------- | ----------------------------------------------- | ------- |
| `regexp`      | Regular expression the title should match       | `.+`    |
| `flags`       | Flags of the regular expression, such as `i`    | (empty) |
| `helpMessage` | Message added to the error when the check fails | (empty) |

### Supported events

| Event                 | Behavior                                                                                                                                        |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `pull_request`        | Checks the title. This is the recommended event.                                                                                                |
| `pull_request_target` | Checks the title (since v6.1.0). This event runs with the permissions of the base repository: never run code from the pull request in that job. |
| `merge_group`         | Always passes (since v6.1.0), so that the check can be required in a merge queue. The title is checked on the pull request itself.              |

## Author

👤 **Slashgear**

- Website: https://blog.slashgear.dev/
- Bluesky: [slashgear.dev](https://bsky.app/profile/slashgear.dev)
- Github: [@Slashgear](https://github.com/Slashgear)

## 🤝 Contributing

Contributions, issues and feature requests are welcome!<br />Feel free to check [issues page](https://github.com/Slashgear/action-check-pr-title/issues).

## Show your support

Give a ⭐️ if this project helped you!

## 📝 License

Copyright © 2020 [Slashgear](https://github.com/Slashgear).<br />
This project is [MIT](https://github.com/Slashgear/action-check-pr-title/blob/main/LICENSE) licensed.

---

_This README was generated with ❤️ by [readme-md-generator](https://github.com/kefranabg/readme-md-generator)_
