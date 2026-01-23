#!/bin/bash
set -e

echo "=== AI Forecasting - Session Initialization ==="

# Install gh CLI if not available (CCWeb doesn't have it pre-installed)
if ! command -v gh &> /dev/null; then
  echo "Installing gh CLI..."
  mkdir -p ~/.local/bin
  curl -fsSL https://github.com/cli/cli/releases/download/v2.62.0/gh_2.62.0_linux_amd64.tar.gz | \
    tar -xzf - -C /tmp
  mv /tmp/gh_2.62.0_linux_amd64/bin/gh ~/.local/bin/
  export PATH="$HOME/.local/bin:$PATH"
  echo "✓ gh CLI installed"
fi

# gh auto-detects GH_TOKEN (CCWeb) or GITHUB_TOKEN env vars for auth

echo ""
echo "=== Session Ready ==="
echo ""
echo "Current phase: Pre-Milestone 1 (setup and planning)"
echo "Read PROJECT.md for vision and roadmap"
echo ""

exit 0
