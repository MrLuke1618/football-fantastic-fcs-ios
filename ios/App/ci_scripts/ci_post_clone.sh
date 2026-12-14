#!/bin/sh
set -e

# Ensure Homebrew & Node.js are on PATH for Apple Xcode Cloud (Apple Silicon & Intel)
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"

if ! command -v node >/dev/null 2>&1; then
  echo "[ci_post_clone] Installing Node.js via Homebrew..."
  brew install node
fi

REPO_ROOT="${CI_PRIMARY_REPOSITORY_PATH:-$(cd "$(dirname "$0")/../../.." && pwd)}"
cd "$REPO_ROOT"

echo "[ci_post_clone] Installing npm dependencies..."
npm ci

echo "[ci_post_clone] Building production web bundle..."
npm run build

echo "[ci_post_clone] Syncing Capacitor iOS project..."
npx cap sync ios

echo "[ci_post_clone] Done."
