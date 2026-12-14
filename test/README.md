# Local TLS test server

A tiny HTTPS server with a sample self-signed certificate, for testing the
continue button against a local origin.

> **Warning:** `key.pem` is a throwaway sample key committed for localhost
> testing only. Never use it anywhere else. Generate your own key for
> anything beyond this test.

## Run

From the repo root:

```powershell
npm run test:server
```

Or directly:

```powershell
node test/server.cjs
```

The server listens on `https://127.0.0.1:8443/`.

## Test the plugin

1. Enable the plugin in `~/.config/opencode/opencode.json(c)`:
   ```jsonc
   { "plugins": ["./opencode-desktop-cert-continue"] }
   ```
2. Open `https://127.0.0.1:8443/` in the OpenCode Desktop built-in browser.
3. Expected: certificate error card with **Reload** and
   **Accept the risk and continue** buttons (the "Open in default browser"
   link sits on its own line below).
4. Click **Accept the risk and continue**.
   Expected: the page loads and shows `TLS TEST OK`.

## Sample certificate

- Subject: `CN=127.0.0.1`, SAN `IP:127.0.0.1,DNS:localhost`
- Files: `cert.pem` + `key.pem` in this folder

Regenerate your own with:

```powershell
openssl req -x509 -newkey rsa:2048 -keyout test/key.pem -out test/cert.pem -days 365 -nodes -subj '/CN=127.0.0.1' -addext 'subjectAltName=IP:127.0.0.1,DNS:localhost'
```

Check the fingerprint with:

```powershell
openssl x509 -in test/cert.pem -noout -fingerprint -sha256
```
