# opencode-desktop-cert-continue

[![License: WTFPL](https://img.shields.io/badge/license-WTFPL-brightgreen.svg)](LICENSE)
[![OpenCode Desktop](https://img.shields.io/badge/OpenCode%20Desktop-plugin-8b7cf6.svg)](https://opencode.ai/docs/)
[![CI](https://github.com/babico/opencode-desktop-cert-continue/actions/workflows/ci.yml/badge.svg)](https://github.com/babico/opencode-desktop-cert-continue/actions/workflows/ci.yml)

**English** · [Türkçe](README.tr.md)

An OpenCode Desktop GUI plugin that adds an inline **Accept the risk and continue** button to the built-in browser's certificate error card, next to **Reload**.

![OpenCode Desktop certificate error card](assets/error-page.png)

### Why

OpenCode Desktop's built-in browser blocks HTTPS sites with untrusted certificates and only offers reload. This plugin adds an explicit continue button so you can proceed after checking the certificate warning.

### Features

- **Explicit continue button** on the certificate error card, cloned from OpenCode's own Reload button so it matches the native styling.
- **Narrow scope:** only `ERR_CERT_AUTHORITY_INVALID` errors on HTTPS main-frame navigations.
- **Per-tab, per-origin, per-certificate approval:** approval is kept in memory, keyed by WebContents + origin + SHA-256 certificate fingerprint.
- **No trust changes:** no auto-trust, no TLS bypass flags, no OS trust-store modifications.
- **Validity check:** expired or not-yet-valid certificates are rejected before the button is offered.
- **Localized:** 54 OpenCode Desktop locales plus regional aliases; English fallback.
- Button tooltip shows the origin and SHA-256 fingerprint.

### Installation

The plugin ships with a prebuilt `gui-experimental.cjs`; no build step is needed to use it.

#### 1. npm (recommended)

Install from the npm registry and register it in the global config with OpenCode's package-plugin CLI:

```sh
opencode plugin add @babico/opencode-cert-continue
```

You can also install straight from GitHub using npm's Git package specifier:

```sh
opencode plugin add github:babico/opencode-desktop-cert-continue
```

Or install the package manually with npm in the global OpenCode config directory:

```sh
cd ~/.config/opencode
npm install @babico/opencode-cert-continue
```

Then add `"@babico/opencode-cert-continue"` to the `plugins` array in `~/.config/opencode/opencode.json(c)`:

```jsonc
{
  "plugins": [
    "@babico/opencode-cert-continue"
  ]
}
```

OpenCode manages package plugins from the global config; Desktop loads the `./gui-experimental` bundle from the same server automatically.

#### 2. Copy into the global plugins folder

```sh
git clone https://github.com/babico/opencode-desktop-cert-continue.git \
  ~/.config/opencode/plugins/opencode-desktop-cert-continue
```

OpenCode Desktop scans the global plugins folder and loads the plugin automatically.

#### 3. Alternative: load from any directory

```sh
git clone https://github.com/babico/opencode-desktop-cert-continue.git \
  ~/Projects/opencode-desktop-cert-continue
```

Add the absolute path to the `plugins` array in `~/.config/opencode/opencode.json`:

```jsonc
{
  "plugins": [
    "/home/USER/Projects/opencode-desktop-cert-continue"
  ]
}
```

Config changes are watched live by OpenCode; a restart is usually not required.

#### Requirements

- OpenCode Desktop (GUI plugin support)
- Node.js 20+ for local development and the test TLS server

### Usage

1. Open an HTTPS site with an untrusted certificate in OpenCode Desktop's built-in browser, for example `https://self-signed.badssl.com`.
2. On the certificate error card, click **Accept the risk and continue** next to **Reload**.
3. The site loads after the explicit click. Approval is remembered only in memory for that tab, origin and certificate fingerprint.

### Behavior

- Only `ERR_CERT_AUTHORITY_INVALID` on HTTPS main-frame navigations is handled.
- Approval is in memory, keyed by WebContents + origin + SHA-256 certificate fingerprint.
- Certificate validity dates are checked before offering the button.
- No auto-trust, no TLS flags, no trust-store changes.
- One click approves one origin/fingerprint pair; navigating to another origin does not widen approval.

### How it works

- The main-process part listens to Electron's `certificate-error` event, rejects the default error page, and emits the pending origin and SHA-256 fingerprint to the renderer.
- The renderer part mirrors OpenCode's Reload button on the error card and inserts a sibling **Accept the risk and continue** button; it keeps retrying while OpenCode re-renders the card.
- Clicking the button sends an IPC approval to the main process, which allows the next load for that exact key and reloads the URL.
- Button text and regional locale aliases live in `gui-experimental.cjs` under `copy` and `aliases`.

### Project structure

```text
opencode-desktop-cert-continue/
├── assets/
│   └── error-page.png       # README screenshot
├── test/
│   ├── cert.pem             # sample localhost certificate
│   ├── key.pem              # throwaway sample key (test only)
│   └── server.cjs           # local HTTPS test server
├── gui-experimental.cjs     # prebuilt Desktop GUI bundle
├── CONTRIBUTING.md
├── LICENSE
└── README.md / README.tr.md
```

### Development

```sh
node --check gui-experimental.cjs
npm run test:server   # local HTTPS server at https://127.0.0.1:8443/
npm pack --dry-run    # verify the published tarball
```

- The plugin is intentionally a single file, `gui-experimental.cjs`; no build step is required.
- Edit `gui-experimental.cjs` and reload OpenCode Desktop to test changes.
- `test/README.md` documents the local TLS test server and sample certificate.

### Contributing

Issues and pull requests welcome: https://github.com/babico/opencode-desktop-cert-continue/issues

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, manual test steps and rules.

### License

[WTFPL](LICENSE) — *Do What The Fuck You Want To Public License*.
