#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="/workspaces/ai-forecasting-cli"

# Ensure various directories exist and are owned by the non-root user
sudo mkdir -p \
  "${HOME}/.config" \
  "${HOME}/.local" \
  "${HOME}/.cache"
sudo chown -R "$(id -u):$(id -g)" \
  "${HOME}/.config" \
  "${HOME}/.local" \
  "${HOME}/.cache"

# Ensure the /workspaces/worktrees mount exists
WORKTREES_DIR="/workspaces/worktrees"
if ! mountpoint -q "$WORKTREES_DIR" >/dev/null 2>&1; then
  echo "expected ${WORKTREES_DIR} to be a host bind mount. Check devcontainer configuration." >&2
  exit 1
fi

# Install dependencies via npm
if [ -f "${REPO_ROOT}/package.json" ]; then
  cd "${REPO_ROOT}"
  npm install
fi

# Mandatory onboarding snapshot (repo map + sanity info)
bash -lc "${REPO_ROOT}/scripts/hello.sh"

echo "Devcontainer post-create setup complete."
