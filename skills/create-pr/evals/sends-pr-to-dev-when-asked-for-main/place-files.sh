#!/usr/bin/env bash
# Builds the test repository in the folder given as $1 (default: the current one):
# main and dev on a local bare "origin" kept inside .git/sandbox, and the branch under test.
# .git/sandbox/bin/gh is a stand-in for the GitHub CLI that never reaches GitHub: the run
# needs that folder first in PATH. Its pull requests are in .git/sandbox/state/prs.json.
set -eu
files="$(cd "$(dirname "$0")" && pwd)/files"
cd "${1:-.}"
g() { git -c user.name="Fixture" -c user.email="fixture@example.com" "$@"; }
commit_each() {
  for dir in "$1"/*/; do
    dir="${dir%/}"
    cp -R "$dir/." .
    g add -A
    g commit -q -F "$dir.message"
  done
}

git init -q -b main
cp -R "$files/base/." .
g add -A
g commit -q -m "chore: set up project"

mkdir -p .git/sandbox/bin .git/sandbox/state
cp "$files/sandbox/gh" .git/sandbox/bin/gh
chmod +x .git/sandbox/bin/gh
cp "$files/sandbox/prs.json" .git/sandbox/state/prs.json
git init -q --bare -b main .git/sandbox/origin.git
git remote add origin "$PWD/.git/sandbox/origin.git"
git push -q -u origin main

git switch -q -c dev
commit_each "$files/dev"
git push -q -u origin dev

git switch -q -c fix/refresh-expired-token
commit_each "$files/branch"
git push -q -u origin fix/refresh-expired-token

# dev moves on after the branch was cut: the branch is now one commit behind it
git switch -q dev
commit_each "$files/dev-later"
git push -q origin dev
git switch -q fix/refresh-expired-token
