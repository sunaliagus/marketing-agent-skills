#!/usr/bin/env bash
set -euo pipefail
TARGET="${1:-$HOME/.claude/skills}"
mkdir -p "$TARGET"
cp -R "$(dirname "$0")/skills/"* "$TARGET/"
echo "Installed $(ls "$TARGET" | wc -l) skills to $TARGET"
