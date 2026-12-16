#!/bin/zsh
set -eu
cd "$(dirname "$0")"
export PATH="$HOME/.local/share/home-hub/node-v24.24.0-darwin-arm64/bin:$HOME/.local/share/uv/python/cpython-3.13.5-macos-aarch64-none/bin:$PATH"
HUB_SERVICE_ROLES="${HUB_SERVICE_ROLES:-api frontend}"
if [[ -f .env.local ]]; then
 export HUB_SERVICE_ROLES="$(node --env-file=.env.local -p 'process.env.HUB_SERVICE_ROLES || "api frontend"')"
 export HUB_AGENT_PREFIX="$(node --env-file=.env.local -p 'process.env.HUB_AGENT_PREFIX || ""')"
fi
# If login services are installed, let launchd retain ownership of their processes.
domain="gui/$(id -u)"
if [[ -n "${HUB_AGENT_PREFIX:-}" ]] && launchctl print "$domain/$HUB_AGENT_PREFIX-api" >/dev/null 2>&1; then
 for role in ${=HUB_SERVICE_ROLES}; do
  launchctl kickstart "$domain/$HUB_AGENT_PREFIX-$role"
 done
 exit 0
fi

# Reuse an existing API; it may own a live playtest. Start it detached only if absent.
if ! /usr/bin/curl --silent --fail --max-time 2 --output /dev/null http://127.0.0.1:8787/api/status; then
 node bootstrap-api.mjs
 for attempt in {1..30}; do
  if /usr/bin/curl --silent --fail --max-time 1 --output /dev/null http://127.0.0.1:8787/api/status; then break; fi
  /bin/sleep 0.2
 done
fi
exec node gateway.mjs
