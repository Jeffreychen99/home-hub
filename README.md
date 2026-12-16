# Home Hub

A loopback dashboard with optional Finance, Music Add, Endless Apple and Codex integrations.
Use Node 24 and Python 3. Run `node server.mjs` and `node gateway.mjs` in separate
terminals, then visit http://127.0.0.1:8788. No npm install is needed to start.
Run `node --test projects.test.mjs finance-service.test.mjs` for offline checks.

Clone integrations as sibling folders named finance-tracker, music-add and endless-apple
and follow each project's setup instructions. Copy .env.example to .env.local to
override paths and host settings. Environment variables take precedence.
Missing services can leave their views unavailable. Chat requires a local Codex setup.
Keep this trusted-device application private. It can run tasks and access personal data.

The checked-in frontend is built. Optional theme regeneration with
`python3 theme/build-theme.py` uses available sibling sources and optional local artwork,
hunt configuration and catalog. Rebuild with both siblings for both embedded views. Generated game data and private deployment files stay local.
Back up data/, .env.local and machine-specific setup separately.

## Before committing

Run `sh .githooks/install` once per clone. Install Gitleaks before committing.
The hooks scan staged files and outgoing history. New files are ignored by
default. Review them before adding an exact !/path entry to .gitignore,
including !/parent/ entries for any new directories. Review the staged diff for
private data and locally generated assets before publishing.
