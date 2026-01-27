#!/bin/bash
# SessionStart hook - keep this fast (runs on every session)

set -e

# Install gh CLI if not available
if ! command -v gh &> /dev/null; then
    mkdir -p ~/.local/bin
    curl -fsSL https://github.com/cli/cli/releases/download/v2.62.0/gh_2.62.0_linux_amd64.tar.gz | \
        tar -xzf - -C /tmp
    mv /tmp/gh_2.62.0_linux_amd64/bin/gh ~/.local/bin/
    export PATH="$HOME/.local/bin:$PATH"
fi

echo "Phase: Pre-Milestone 1 | Read PROJECT.md for vision"
exit 0
