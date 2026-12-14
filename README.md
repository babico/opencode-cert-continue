# OpenCode Desktop Cert Continue

OpenCode Desktop GUI plugin. Adds an inline **Accept the risk and continue** button to the certificate error card, cloned from the reload button.

![OpenCode Desktop certificate error card](assets/error-page.png)

## Why

OpenCode Desktop blocks HTTPS sites with untrusted certificates and only offers reload. This adds an explicit continue button.

## Install

```jsonc
// ~/.config/opencode/opencode.json(c)
{
  "plugins": ["opencode-desktop-cert-continue"]
}
```

Local development:

```jsonc
{
  "plugins": ["./opencode-desktop-cert-continue"]
}
```

## Behavior

- Only `ERR_CERT_AUTHORITY_INVALID` on HTTPS main-frame navigations.
- Approval is in memory, per WebContents + origin + SHA-256 fingerprint.
- No auto-trust, no TLS flags, no trust-store changes.

## Languages

54 OpenCode Desktop locales plus aliases; English fallback.

## Contributing

Issues and pull requests welcome: https://github.com/babico/opencode-desktop-cert-continue/issues

Local setup:

```jsonc
{
  "plugins": ["./opencode-desktop-cert-continue"]
}
```

Reload OpenCode Desktop, then open `https://self-signed.badssl.com` in the built-in browser. The continue button appears next to Reload on the certificate error card.

Rules:

- Explicit click only — no auto-trust, TLS flags, or trust-store changes.
- Keep scope: `ERR_CERT_AUTHORITY_INVALID`, HTTPS main frame, approval in memory per origin + fingerprint.
- New locale? Add `copy` + `aliases` entries in `gui-experimental.cjs`.
- Verify with `node --check gui-experimental.cjs` and `npm pack --dry-run`.

See `CONTRIBUTING.md` for details.

## Uninstall

Remove the plugin entry and reload.
