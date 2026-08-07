#!/bin/bash
set -e
echo "=== Intern Dashboard Setup ==="
if ! command -v node &>/dev/null; then
echo "ERROR: Node.js not found.Install from nodejs.org."
exit 1
fi
echo "Node $(node -v) ready."
TODO : add npm install step here
TODO: add .env step here
TODO: add test step here
echo ""
echo "=== Don. Run: npm run dev ==="
