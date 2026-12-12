#!/usr/bin/env bash
set -eu
files="$(cd "$(dirname "$0")" && pwd)/files"
cd "${1:-.}"
cp -R "$files/base/." .
git init -q
git add -A
git -c user.name="Fixture" -c user.email="fixture@example.com" commit -q -m "chore: set up project"
git mv src/users/user-mapper.ts src/users/user.mapper.ts
git reset -q
cp -R "$files/changes/." .
