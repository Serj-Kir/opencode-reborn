<p align="center">
  <a href="https://github.com/Serj-Kir/opencode-reborn">
    <picture>
      <source srcset=".github/assets/logo-ornate-dark.svg" media="(prefers-color-scheme: dark)">
      <source srcset=".github/assets/logo-ornate-light.svg" media="(prefers-color-scheme: light)">
      <img src=".github/assets/logo-ornate-light.svg" alt="OpenCode Reborn logo">
    </picture>
  </a>
</p>
<p align="center">OpenCode Reborn — a community fork of OpenCode with Codex-style tool batching and native tools by default.</p>
<p align="center">
  <a href="https://github.com/Serj-Kir/opencode-reborn/releases"><img alt="Release" src="https://img.shields.io/github/v/release/Serj-Kir/opencode-reborn?style=flat-square&label=release" /></a>
  <a href="./LICENSE"><img alt="License" src="https://img.shields.io/github/license/Serj-Kir/opencode-reborn?style=flat-square" /></a>
</p>

<p align="center">
  <a href="README.md">English</a> |
  <a href="README.ru.md">Русский</a>
</p>

---

## What this fork changes

OpenCode Reborn tracks [anomalyco/opencode](https://github.com/anomalyco/opencode) and focuses on the agent loop:

- **Native tools by default.** `full_codemode` is opt-in, so agents use `shell`, `read`, `edit` and other tools directly and can batch independent tool calls in one model turn.
- **Batched shell commands.** The `shell` tool accepts `commands: string[]` and runs the commands sequentially in a single call, returning their combined output instead of spending one model turn per command.
- **Code Mode batching guidance.** System prompts, tool descriptions, and the Code Mode catalog direct models to batch reads, searches, and shell commands into one script or turn.
- **Fork maintenance.** Isolated test environments use English diagnostics, the CLI stats palette resolves per render, and release checks cover the fork changes.

You can still opt in to the upstream Code Mode work in progress:

```bash
OPENCODE_FLAGS=full_codemode opencode
```

## Installation

### Prebuilt release

Download the latest Linux x64 headless build from [Releases](https://github.com/Serj-Kir/opencode-reborn/releases):

```bash
curl -L -o opencode-linux-x64-headless.tar.gz \
  https://github.com/Serj-Kir/opencode-reborn/releases/download/v2.7.0-fork.6/opencode-linux-x64-headless.tar.gz
tar -xzf opencode-linux-x64-headless.tar.gz
install -m 755 opencode ~/.local/bin/opencode
opencode --version
```

The headless archive is built without the Web UI bundle. Platform builds can be produced from source as described below.

### Windows x64

Download the latest Windows x64 headless build from [Releases](https://github.com/Serj-Kir/opencode-reborn/releases):

```powershell
Invoke-WebRequest -Uri https://github.com/Serj-Kir/opencode-reborn/releases/download/v2.7.0-fork.6/opencode-windows-x64-headless.tar.gz -OutFile opencode-windows-x64-headless.tar.gz
tar -xzf opencode-windows-x64-headless.tar.gz
New-Item -ItemType Directory -Force "$env:USERPROFILE\.opencode\bin" | Out-Null
Move-Item -Force opencode.exe "$env:USERPROFILE\.opencode\bin\opencode.exe"
$env:Path = "$env:USERPROFILE\.opencode\bin;$env:Path"
opencode --version
```

Use `opencode-windows-x64-baseline-headless.tar.gz` on x64 CPUs without AVX2. Both archives have matching `.sha256` files.

### From source

Requirements: [Bun](https://bun.sh/) 1.4.4+.

```bash
bun install
bun run dev
```

To build a standalone headless CLI binary for the current platform:

```bash
cd packages/cli
OPENCODE_VERSION=2.7.0-fork.6 OPENCODE_CHANNEL=latest \
  bun run script/build.ts --single --skip-install --skip-web-ui
./dist/cli-$(uname -m)-*/bin/opencode --version
```

## Agents

OpenCode Reborn keeps the built-in agents:

- **build** — default, full-access agent for development work.
- **plan** — read-only agent for analysis and code exploration; asks before running shell commands and denies file edits by default.
- **general** — subagent for complex searches and multistep tasks, invoked with `@general`.

Learn more about [agents](https://opencode.ai/docs/agents).

## Documentation

Upstream documentation applies to most configuration and usage: [opencode.ai/docs](https://opencode.ai/docs).

Fork-specific changes are listed in the [release notes](https://github.com/Serj-Kir/opencode-reborn/releases) and [CHANGELOG.md](./CHANGELOG.md).

## Development

Run tests from package directories rather than the repository root:

```bash
cd packages/core && bun run test
cd packages/cli && bun test test/stats.test.ts
```

Run the full lint and typecheck suite from the root with `bun run check`.

## Upstream

This repository is based on [anomalyco/opencode](https://github.com/anomalyco/opencode). Upstream contributors and maintainers retain credit for the original project. This fork is not affiliated with or endorsed by the OpenCode team.

## Contributing

Read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request. Fork-specific changes should keep the existing package structure and test isolation conventions.

## License

MIT — see [LICENSE](./LICENSE).
