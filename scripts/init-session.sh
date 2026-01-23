#!/bin/bash
set -e

echo "=== AI Forecasting CLI - Session Initialization ==="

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

# Install npm dependencies
echo "Installing dependencies..."
npm ci --silent
echo "✓ Dependencies installed"

# Type check
echo "Running type check..."
npm run typecheck
echo "✓ Type check passed"

echo ""
echo "=== Session Ready ==="

exit 0
