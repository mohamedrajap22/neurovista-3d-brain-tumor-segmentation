#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
if [[ ! -f .venv/bin/python ]]; then
  echo "Run ./setup_linux.sh first."
  exit 1
fi
source .venv/bin/activate
python run.py
