#!/bin/bash
set -e

echo "=== AI Forecasting CLI - Session Initialization ==="

# Detect environment
if [ "$CLAUDE_CODE_REMOTE" = "true" ]; then
  echo "Environment: Claude Code Web"
  echo ""

  # Install gh CLI (not pre-installed in web)
  echo "Installing gh CLI..."
  curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo dd of=/usr/share/keyrings/githubcli-archive-keyring.gpg
  sudo chmod go+r /usr/share/keyrings/githubcli-archive-keyring.gpg
  echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null
  sudo apt-get update -qq
  sudo apt-get install -y -qq gh > /dev/null
  echo "✓ gh CLI installed"

  # Configure gh authentication
  if [ -n "$GITHUB_TOKEN" ]; then
    echo "$GITHUB_TOKEN" | gh auth login --with-token
    echo "✓ gh authenticated"
  else
    echo "⚠ GITHUB_TOKEN not set - gh commands requiring auth will fail"
    echo "  Set GITHUB_TOKEN in session environment variables to enable PR creation, etc."
  fi

  # Install npm dependencies
  echo ""
  echo "Installing dependencies..."
  npm ci --silent
  echo "✓ Dependencies installed"

else
  echo "Environment: Local devcontainer"
  echo "✓ Environment pre-configured"
fi

# Common checks for both environments
echo ""
echo "Running type check..."
npm run typecheck
echo "✓ Type check passed"

echo ""
echo "=== Session Ready ==="
echo ""
echo "Quick start:"
echo "  npm test              # Run tests"
echo "  npm run dev -- --help # CLI help"
echo "  bash scripts/hello.sh # Project overview"
echo ""

if [ "$CLAUDE_CODE_REMOTE" = "true" ] && [ -z "$GEMINI_API_KEY" ]; then
  echo "Note: GEMINI_API_KEY not set - using mock forecaster"
  echo "      Set GEMINI_API_KEY in session env to use real Gemini API"
  echo ""
fi

exit 0
