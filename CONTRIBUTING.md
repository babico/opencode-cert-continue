# Contributing

Thanks for helping improve `opencode-desktop-cert-continue`.

## Setup

Requirements:

- OpenCode Desktop
- Node.js (for `node --check` and `npm pack --dry-run`)

Install locally:

```jsonc
// ~/.config/opencode/opencode.json(c)
{
  "plugins": ["./opencode-desktop-cert-continue"]
}
```

Restart or reload OpenCode Desktop after changing the config.

## Test manually

1. Open `https://self-signed.badssl.com` in the built-in browser.
   Expected: certificate error card, with **Accept the risk and continue** next to **Reload**.
2. Click the continue button.
   Expected: the site loads. Approval is in memory only, scoped to that tab, origin, and certificate fingerprint.
3. Open a normal HTTPS site such as `https://example.com`.
   Expected: no button, page loads normally.

## Rules

- Explicit user click only. Never auto-trust certificates.
- No TLS bypass flags and no OS trust-store changes.
- Keep the scope narrow: `ERR_CERT_AUTHORITY_INVALID` only, HTTPS main-frame navigations only.
- Approval stays in memory, keyed by WebContents + origin + SHA-256 fingerprint.
- Certificate validity dates must still be checked.

## Locales

Button text lives in `gui-experimental.cjs`:

- `copy`: one entry per locale
- `aliases`: regional variants (for example `pt-BR` → `br`) pointing at a `copy` entry

When adding a locale, add both entries and keep the English fallback working.

## Before opening a PR

```powershell
node --check gui-experimental.cjs
npm pack --dry-run
```

- `npm pack --dry-run` should list exactly the intended tarball files.
- Describe how you tested (which URL, button visible, click loads the site).
- Keep changes focused; the plugin is intentionally a single file, `gui-experimental.cjs`.

## Issues

Open an issue with:

- OpenCode Desktop version and OS
- Locale/language in use
- URL pattern (no private addresses or internal hostnames)
- What the error card shows, and whether the button appears
