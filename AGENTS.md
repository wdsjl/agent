# Agent repository

Minimal placeholder repository (`wdsjl/agent`). There is no application runtime, package manager, or automated test/lint/build pipeline yet.

## Cursor Cloud specific instructions

### What this repo is

- Root `README.md` — project title only (`# agent`).
- `hello` — canonical “artifact” file; expected content is exactly `hello world wdsjl~` (no trailing newline required for manual checks, but the committed file may include one).
- `docs/README.md` — placeholder (`1`).

No `package.json`, Docker Compose, Makefile, or `.devcontainer` configuration exists. Do not assume services or ports until real application code is added.

### Services

| Service | Required? | Notes |
|---------|-----------|--------|
| (none)  | No        | Nothing to start for local dev |

### Update script (VM startup)

The VM update script is a no-op (`true`) because there are no dependencies to refresh. After adding tooling (e.g. `package.json`), change the update script to match that package manager (e.g. `npm ci`).

### Verify environment / “hello world”

From repository root:

```bash
test "$(tr -d '\n' < hello)" = "hello world wdsjl~" && echo "OK"
```

Or simply:

```bash
cat hello
```

### Lint / test / build / dev

Not defined in this repository. When tooling is added, document commands here and in the root `README.md`.

### Git

- Default branch: `main`.
- No Husky hooks or `.github/workflows` in the tree.
