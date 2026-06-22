#!/bin/bash
set -e

# Install all workspace dependencies
pnpm install --frozen-lockfile

# Apply any new DB schema changes (non-interactive)
pnpm --filter @workspace/db run push-force

# Rebuild composite libs so generated types are fresh
pnpm run typecheck:libs
