# Home Hub

A loopback dashboard with a shared menu, chat, diagnostics and persistent tool views.
The Hub has no fixed project list. This repository contains the host and its shared
theme. Each optional tool owns its server adapter, menu card, routes and frontend.

## Ownership

- `core/` composes the shell and browser bundle at API startup.
- `integrations/registry.mjs` loads trusted local directories in menu order.
- `server.mjs` owns the API, session token and service lifetime.
- `gateway.mjs` owns the loopback proxy and document navigation.
- `theme/` owns shared components and the mounted view lifecycle.

The ignored `integrations.local.json` holds an `adapters` array of paths. Relative
paths resolve from that file. An absent default file starts the host without any
adapters. `HUB_CONFIG` selects another registry. Restart the API and gateway
together after registry changes, once any running jobs have finished.

## Adapter contract

Each directory supplies an `adapter.mjs`, a `view.json` and a `card.html` link.
The manifest defines a unique `id`, `title`, exact `paths`, virtual `home`,
`entry` script and menu `shortcuts`. Optional fields include a proxy `prefix`,
`aliases`, `preview`, `styles`, `scene`, `infrastructure`, and a read-only `warm` path.
Paths to source files are relative to the adapter. Keep configuration and secrets
out of the manifest and frontend. Only browser-facing navigation metadata is sent
to the page.

The module exports `create({root, token, ChatBridge, handleChat})` returning
`handle(req,res,url,send)` and optional `close()` and `status` properties.
Return true after handling an API request, false to continue. An optional
`gateway(context)` returns false to pass through. The gateway serves the shell
for direct navigation and forwards fragment requests to the tool. A transform
function can adapt a standalone entry before it is wrapped for its mounted pane.

Adapters run as trusted code with local process privileges. Never use a registry
from an untrusted source. Keep the running service private. Local settings, logs,
job state, generated bundles and licensed artwork are excluded from Git.

## Development

Use Node 24 or later. Run `node server.mjs` and `node gateway.mjs` in separate
terminals. The default gateway listens on http://127.0.0.1:8788.
Run `node --test integrations/*.test.mjs theme/app-routes.test.mjs` for host checks.
Run `python3 theme/build-theme.py` after changing theme sources. Generated
compatibility files in `public/` are local. Edit the owners in `core/` or the
appropriate adapter instead.

Run `sh .githooks/install` per checkout and install Gitleaks. Review every new
source path before adding it to the exact allowlist in `.gitignore`.
