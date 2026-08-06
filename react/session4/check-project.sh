> #!/bin/bash
> set -e
> echo "=== Project Health Check ==="
> if [-d "node_modules"]; then
> echo "node_modules exits"
> else
> echo "node_modules missing - run:npm install"
> fi
> if[-f ".env"]; then
> echo ".env file found"
> else
> echo ".env missiong - copy from .env.example"
> fi
> TS_COUNT=$(find src/ -name "*.ts" -o -name "*.tsx" | wc -l | tr -d ' ')

echo "found $TS_COUNT typescript files in src"
echo ""
echo "Test files:"
for FILE in src/test/*.test.ts src/**/*.test.tsx; do
  [ -f "$FILE" ] && echo "  - $FILE"
done
echo ""
echo "=== Check complete ==="
