# envdoc

[![npm](https://img.shields.io/npm/v/@bobfromarcher/envdoc?color=cb3837&logo=npm)](https://www.npmjs.com/package/@bobfromarcher/envdoc)
[![CI](https://github.com/bobfromarcher/envdoc/actions/workflows/ci.yml/badge.svg)](https://github.com/bobfromarcher/envdoc/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/@bobfromarcher/envdoc?color=blue)](LICENSE)
[![zero deps](https://img.shields.io/badge/dependencies-0-success)](package.json)

Finds every environment variable your code reads and tells you which ones are documented. It can generate a `.env.example`, print a Markdown table, or fail CI when code references a variable that is missing from your `.env.example`. No dependencies, no AI.

A new `process.env.SOMETHING` that never makes it into `.env.example` is a common cause of "works on my machine". envdoc reads your source the way your runtime does and reports the drift.

<p align="center"><img src="demo.svg" alt="envdoc running on a sample project" width="520"></p>

## Install

```bash
npm install -g @bobfromarcher/envdoc
# or run once:
npx @bobfromarcher/envdoc
```

## Languages

envdoc recognises environment access in JavaScript and TypeScript (`process.env.X`, `process.env['X']`, `import.meta.env.X`), Python (`os.environ['X']`, `os.environ.get('X')`, `os.getenv('X')`), Go (`os.Getenv("X")`, `os.LookupEnv`), and Ruby (`ENV['X']`).

## Usage

```bash
envdoc [path] [options]
```

| Option | Description |
| --- | --- |
| `--write` | Create `.env.example` or append missing variable names. Existing text is preserved. |
| `--check` | Exit 1 if code uses vars missing from `.env.example` |
| `--markdown`, `--md` | Print a Markdown table of all referenced variables |
| `--json` | Print raw JSON |
| `--env <file>` | The dotenv file to diff against (default `.env.example`) |
| `-h, --help` | Show help |
| `-v, --version` | Show version |

## Examples

```bash
envdoc                      # summary for the current directory
envdoc --write              # create .env.example or append missing names
envdoc src --markdown > ENV.md
```

## Guard it in CI

```yaml
# .github/workflows/env.yml
- run: npx @bobfromarcher/envdoc --check
```

For a first run, use `--check` to see which declarations your example is missing. If your sources are under `src` and `.env.example` is at the project root, run `npx @bobfromarcher/envdoc src --check --env .env.example` from that root. Check the scope and findings before adding the command to CI.

## Fast path

When [ripgrep](https://github.com/BurntSushi/ripgrep) is on your `PATH`, envdoc uses it to list files (respecting `.gitignore`) and scans thousands of files in milliseconds. Without ripgrep it falls back to a built-in Node walk with the same results and still zero npm dependencies.

## Development

```bash
git clone https://github.com/bobfromarcher/envdoc
cd envdoc
node test/test.js
```

CI runs the suite on Node 18, 20 and 22 across Linux, macOS and Windows.

## License

MIT, bobfromarcher.
