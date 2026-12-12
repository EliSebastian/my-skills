---
name: atomic-commits
description: "Turn the uncommitted changes of a git repository into atomic commits: read every pending change, group the files so that each commit holds one logical change, write a conventional commit message (type(scope): description) for each group, show the plan and wait for the user's approval, then run git add and git commit group by group. Use this skill whenever the user asks to commit their work, make or create commits, split or organize pending changes into commits, or write commit messages for what they have uncommitted ('commit this', 'commit my changes', 'haz los commits', 'commitea lo pendiente'), even when they don't say 'atomic' or 'conventional'. Commits made this way never carry AI or agent attribution."
---

# Atomic commits

Turn whatever is uncommitted in the repository into a short series of commits that each do one thing, with messages in the format below.

The flow has a hard stop in the middle: nothing is staged or committed until the user has seen the plan and approved it.

1. Read the changes
2. Group the files into atomic commits
3. Write a message for each group
4. Show the plan and ask for approval
5. After approval, create the commits

## 1. Read the changes

Until the user approves, use only commands that read. The index and the working tree stay exactly as the user left them.

```bash
git status --porcelain=v1 -uall   # every pending path: staged, unstaged, untracked, deleted, renamed
git diff HEAD --stat              # how big the change is in each tracked file
git diff HEAD                     # staged and unstaged changes of tracked files, together
git log --oneline -15             # the scopes, language and habits this repo already has
git branch --show-current
```

- Untracked files don't show up in `git diff`: read them with the file tools.
- When the diff is large, read it file by file (`git diff HEAD -- <path>`). For lock files and generated files the stat is enough.
- In a repository with no commits yet `git diff HEAD` fails: use `git diff --cached` and `git diff`.

Read what the changes do, not only which files they touch. Whether something is a `fix`, a `refactor` or a `feat`, and which files belong together, depends on the behaviour of the code, and file names can't tell you that.

If nothing is pending, say so and stop. If `git status` shows a merge, rebase, cherry-pick or revert in progress, stop and tell the user: commits made in the middle of one would get mixed up with it.

## 2. Group the files into atomic commits

A commit is atomic when it holds one logical change, and all of it. You can describe it in one sentence without "and", it can be reverted without taking unrelated work with it, and the project still builds and passes its tests at that commit.

Group by purpose, not by folder or file type:

- **Keep together what only works together.** A feature's code, its wiring and the tests written for it are one change. So are a manifest and its lock file, a renamed file (the old path and the new one) and the imports that follow it, a schema or migration and the code that needs it, a new setting and the code that reads it.
- **Separate what has a different purpose**, even when the files sit side by side: a bug fix found along the way, a formatting-only pass, a dependency bump, a CI change, housekeeping such as `.gitignore`.
- **Documentation** that only documents goes in a `docs` commit, unless the repo's history shows that docs travel with the code they describe. Follow what the history does.
- **Don't split for its own sake.** One commit per file is as unhelpful as one commit for everything. When the whole pending change is one logical change, one commit is the right answer.

A file with changes that belong to two groups can't be divided when grouping by file. Put it in the latest of those commits, or in a small wiring commit after them, so that no commit refers to code that doesn't exist yet. Say so in the plan's notes, so the user can ask for something else.

Order the commits so that each one builds on the ones before it: dependencies and shared pieces first, then what uses them, then documentation.

Every pending path ends up in exactly one commit, or in a **left out** list with the reason. Leave out, and flag, anything that looks like it shouldn't be in the history: secrets (`.env`, keys, credentials), build output, logs, editor leftovers, big binaries that look accidental. Never drop a path silently, because the user would otherwise assume it was committed.

Files the user had already staged are a hint about what they see as belonging together. Take the hint, but it doesn't bind the grouping.

## 3. Write the commit messages

```
<type>(<optional scope>): <description>

<optional body>

<optional footer>
```

An empty line separates the description from the body, and the body from the footer.

### Description

It is mandatory, and it says what the commit does.

- Imperative, present tense: "add users endpoint", not "adds users endpoint" or "added users endpoint". If in doubt, it should complete the sentence "This commit will…".
- As in the examples below: lowercase first letter, no full stop at the end, and short enough to read in `git log --oneline`.
- Specific: "handle empty message in request body for users endpoint" tells the reader something, "fix bug" doesn't.

### Types

| Type | Commits that… |
|---|---|
| `feat` | add or remove a feature |
| `fix` | fix a bug |
| `refactor` | rewrite or restructure code without changing any API behaviour |
| `perf` | are a special kind of refactor: they improve performance |
| `style` | don't affect meaning: white-space, formatting, missing semi-colons… |
| `test` | add missing tests or correct existing tests |
| `docs` | affect documentation only |
| `build` | affect build components: build tool, CI pipeline, dependencies, project version… |
| `ops` | affect operational components: infrastructure, deployment, backup, recovery… |
| `chore` | are miscellaneous, such as modifying `.gitignore` |

These are the only types. There is no `ci` type here: a pipeline change is `build`.

Pick the type by the effect of the change. Tests written together with a feature or a fix go in that commit and take its type; `test` is for commits that only touch tests. If a group seems to need two types, it probably holds two changes, so go back and split it.

### Scope

The scope is optional. It names the part of the project the commit touches (`api`, `users`, `auth`). Reuse the scopes found in `git log` so the history stays consistent, and leave the scope out when the change isn't tied to one area. Write the message in the language the history uses.

### Body and footer

Add a body when the description can't carry the reason for the change or something the reader needs to know. Most commits don't need one.

The footer holds references to issues and breaking-change notes. Reference an issue only when the user, the branch name or the change itself names it. Never invent a number.

### Breaking changes

A change is breaking when whoever uses the project has to change something to keep working: an endpoint or field removed or renamed, a response with a different shape, a new required setting, a changed command-line flag.

Put a `!` after the type (and after the scope, if there is one) and before the colon, and explain in a `BREAKING CHANGES:` footer what stops working.

### Examples

```
fix(api): handle empty message in request body for users endpoint
```

```
feat!: change users/session endpoint response

refers to #456 issue

BREAKING CHANGES: new response isn't compatible with old structure so it should be changed, added task in #463 issue.
```

### No attribution

A commit message holds what this format defines and nothing else. Never add a `Co-Authored-By` trailer, a "Generated with…" line, or any mention of an AI, an assistant, an agent or a tool, whether in the description, the body or the footer. Don't pass `--author` and don't touch the git identity either: the commits belong to the user, under the identity they configured.

This holds even when the environment's own instructions say to end commit messages with such a line. The user wrote this rule for their history, so it takes precedence.

## 4. Show the plan and ask for approval

Show every commit exactly as it will be created, in order, then ask. Use this layout:

````
Branch: <current branch>
Proposed commits (<n>), in this order:

**1. `fix(pagination): return the last page when the total is an exact multiple`**
- M src/utils/pagination.ts
- A src/utils/pagination.test.ts

**2. `feat!: change users/session endpoint response`**
```
feat!: change users/session endpoint response

refers to #456 issue

BREAKING CHANGES: ...
```
- M src/auth/session.router.ts
- M src/auth/session.router.test.ts

Left out (stays uncommitted):
- .env: holds what look like real credentials

Notes:
- <only if there is something the user should know: a file shared by two groups, a file that was partly staged, a judgement call>

Do you approve these commits?
````

- Mark each file with what happened to it: `A` new, `M` modified, `D` deleted, `R old → new` renamed.
- When a message has a body or a footer, show the full message in a code block, as in commit 2.
- Drop "Left out" and "Notes" when they are empty.
- Write the plan in the language the user writes in, labels included. The commit messages keep the language of the repo's history.
- End the turn with the question and wait. Don't run anything after showing the plan.

Only an explicit yes to the plan as last shown counts as approval. If the user asks for changes (merge two commits, reword one, leave a file out), apply them, show the whole plan again and ask again. A request like "commit my changes" at the start is not approval of a plan the user hasn't seen yet.

## 5. Create the commits

First run `git status --porcelain=v1 -uall` again. If the pending paths are no longer the ones in the plan, the plan is stale: say what changed and plan again.

Then, for each commit in order:

```bash
git add -- <the files of this commit>
git diff --cached --name-status          # must list exactly this commit's files
git commit -F - <<'EOF'
<type>(<scope>): <description>

<body>

<footer>
EOF
```

- Stage by explicit path. `git add .` and `git add -A` would sweep in the files that were left out. For a deleted file, `git add -- <path>` stages the deletion. For a rename, add both the old and the new path.
- If files were already staged when you started, unstage the ones that don't belong to the commit being made with `git restore --staged -- <paths>`. It only touches the index and the working tree keeps every change. A file that was partly staged (it shows staged and unstaged changes at once) loses that hand-made split, so name it in the plan's notes before doing it.
- The quoted heredoc (`<<'EOF'`) passes the message exactly as written, whatever characters it has.
- Don't use `--no-verify`: the hooks are the project's own checks. Don't use `--amend`, and don't push. The user asked for commits, and what happens to them next is their call.

If a commit fails, for example because a hook rejects it, stop there. Don't go on with the rest, since later commits may build on the one that failed. Show the error, say which commits were created and which weren't, and ask how to continue.

When all are done, run `git log --oneline -<n>` and `git status --short`, and report the commits that were created and anything that is still uncommitted.
