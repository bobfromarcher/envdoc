# envdoc

[![npm](https://img.shields.io/npm/v/@bobfromarcher/envdoc?color=cb3837&logo=npm)](https://www.npmjs.com/package/@bobfromarcher/envdoc)
[![CI](https://github.com/bobfromarcher/envdoc/actions/workflows/ci.yml/badge.svg)](https://github.com/bobfromarcher/envdoc/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/@bobfromarcher/envdoc?color=blue)](LICENSE)
[![zero deps](https://img.shields.io/badge/dependencies-0-success)](package.json)

> Find every environment variable your code reads, then document it. Generate a `.env.example`, a Markdown table, or **fail CI on undocumented variables**. **Zero dependencies. Zero AI.**

Environment variables are the most common source of "works on my machine" — a
new `process.env.SOMETHING` sneaks in, never makes it into `.env.example`, and
the next person's app crashes on boot. `envdoc` reads your source the way your
runtime does and tells you exactly which variables exist, where, and whether
they're documented.

```
  ● envdoc  135 files scanned via ripgrep

  68 environment variable(s) referenced:
    ✓ FIREWORKS_API_KEY            10×, 10 file(s)
    + DEMONTFORT_PAT                9×, 9 file(s)
    + DAILY_USD_CAP                 3×, 3 file(s)
    + ANTHROPIC_API_KEY            2×, 2 file(s)
    + CRON_SECRET                  1×, 1 file(s)
    ...

  + 67 undocumented (run `envdoc --write`)
```

`✓` = documented in `.env.example` · `+` = used in code but undocumented.

## Install

```bash
npm install -g @bobfromarcher/envdoc
# or run once:
npx @bobfromarcher/envdoc
```

## Languages

`envdoc` recognises env access in **JavaScript / TypeScript** (`process.env.X`,
`process.env['X']`, `import.meta.env.X`), **Python** (`os.environ['X']`,
`os.environ.get('X')`, `os.getenv('X')`), **Go** (`os.Getenv("X")`,
`os.LookupEnv`), and **Ruby** (`ENV['X']`).

## Usage

```bash
envdoc [path] [options]
```

| Option | Description |
| --- | --- |
| `--write` | Write/update `.env.example` (preserves existing values) |
| `--check` | CI mode: exit `1` if code uses vars missing from `.env.example` |
| `--markdown`, `--md` | Print a Markdown table of all referenced variables |
| `--json` | Print raw JSON |
| `--env <file>` | The dotenv file to diff against (default `.env.example`) |
| `-h, --help` | Show help |
| `-v, --version` | Show version |

### Examples

```bash
envdoc                      # summary for the current directory
envdoc --write              # (re)generate .env.example, keeping known values
envdoc src --markdown > ENV.md
```

### Guard it in CI

```yaml
# .github/workflows/env.yml
- run: npx @bobfromarcher/envdoc --check
```

The build fails the moment someone references a variable that isn't documented —
no more silent drift between your code and your `.env.example`.

## Fast by default

When [ripgrep](https://github.com/BurntSushi/ripgrep) is on your `PATH`, `envdoc`
uses it to enumerate files (respecting `.gitignore`) and scans thousands of files
in milliseconds. No ripgrep? It falls back to a built-in pure-Node walk — same
results, still zero npm dependencies.

## Development

```bash
git clone https://github.com/bobfromarcher/envdoc
cd envdoc
node test/test.js
```

CI runs the suite on Node 18/20/22 across Linux, macOS and Windows.

## License

MIT © bobfromarcher
