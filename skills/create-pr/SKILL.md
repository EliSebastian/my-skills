---
name: create-pr
description: "Open a GitHub pull request for the current branch with the gh CLI, following the team's rules: the base is always the dev branch (never main), the body is the team's template ('### What does this PR do?' followed by a list of what the PR does, without the merge checklist), and nothing in it credits an AI or agent. Reads the branch's commits and diff against dev, writes the title and the list, shows the plan and waits for the user's approval, then pushes the branch if needed and runs gh pr create. Use this skill whenever the user asks to create, open, make, raise or send a pull request or PR, to put a branch up for review, or to write a PR description ('open a PR', 'create the pull request', 'PR this branch', 'send this for review', 'abre el PR', 'crea el pull request', 'manda esto a revisión'), even when they don't mention gh, dev or the template, and even when they name another base branch."
---

# Create a pull request

Open a pull request for the current branch with the `gh` CLI, the way the team does it.

A pull request lets the team know one of four things: the feature is ready, the author is stuck and needs help, the author is sharing code or an idea, or the rest of the team may need to adapt to a change in the codebase. Keep that in mind while writing: the reader is a teammate who needs to see quickly what the branch does and whether it affects them.

Three rules hold for every pull request made with this skill:

- **The base is `dev`.** Never `main`, whatever the request says.
- **The body is the team's template**, without the merge checklist.
- **No agent attribution** anywhere in the pull request.

The flow has a hard stop in the middle: nothing is pushed and no pull request is created until the user has seen the plan and approved it.

1. Check that a pull request can be opened
2. Read what the branch brings
3. Write the title and the body
4. Show the plan and ask for approval
5. After approval, push and create the pull request

## 1. Check that a pull request can be opened

Use only commands that read until the user approves.

```bash
git branch --show-current                 # the head branch
git status --porcelain=v1                 # work that isn't committed
gh auth status                            # gh is installed and signed in
git ls-remote --heads origin dev          # dev exists on the remote
gh pr list --head <branch> --state open --json number,title,url,baseRefName,isDraft
```

Stop and tell the user, instead of working around it, when:

- **`gh` is missing or not signed in.** They need to install it or run `gh auth login`.
- **There is no current branch** (detached HEAD), or **the current branch is `dev`, `main` or `master`.** A pull request needs a branch of its own. Say so, and leave creating the branch to them: which commits belong on it is their call.
- **`dev` doesn't exist on the remote.** Don't fall back to `main` or to the repository's default branch, and don't pick a look-alike such as `development` or `develop` on your own. Say what exists and ask.

Two things don't stop the flow but go in the plan's notes:

- **Uncommitted changes.** They aren't part of the pull request. Don't commit, stash or discard them on your own; the user decides whether they go in. If they want them in, they get committed first, and then this flow starts again.
- **A pull request is already open for this branch.** Don't open a second one. Show the one that exists. If its base isn't `dev`, or its body isn't in the template, offer to fix that with `gh pr edit` (section 5), through the same plan and approval.

### Why the base is always `dev`

`main` is what's released. Work reaches it only through `dev`, where the team integrates and checks it first. A pull request opened against `main` skips that step, and a teammate could merge it without noticing.

`gh pr create` targets the repository's default branch when it isn't given a base, and that is usually `main`. So the base is never left implicit: every `gh pr create` in this skill carries `--base dev`.

When the user asks for a pull request "to main", or names any other base, plan it against `dev` anyway and say so at the top of the plan in one sentence, with the reason. They see it before anything happens and can stop there. Don't open the pull request against `main` even if they insist: this rule is the team's, not a default of the skill.

## 2. Read what the branch brings

```bash
git fetch origin dev                                   # only updates origin/dev
git rev-list --left-right --count origin/dev...HEAD    # <behind> <ahead>
git log --no-merges --reverse origin/dev..HEAD         # the commits the PR will hold
git diff --stat origin/dev...HEAD
git diff origin/dev...HEAD                             # what the PR changes, as the reviewer will see it
git ls-remote --heads origin <branch>                  # is the branch on the remote, and at which commit
gh pr list --state all --limit 10 --json title,baseRefName   # how the repo titles its PRs
```

- Read the diff, not only the commit subjects. The list in the body says what the pull request does, and commit messages are often vaguer or narrower than the code. For lock files and generated files the stat is enough.
- **Nothing ahead of `dev`**: there is nothing to open a pull request for. Say so and stop.
- **Behind `dev`**: the branch isn't up to date with its base. Note it in the plan with the number of commits. Don't rebase or merge on your own: that rewrites or adds history the user hasn't asked for.
- If the commits include work that clearly isn't the user's branch (for example, the branch was cut from `main` and drags commits that `dev` doesn't have yet), note that too. The pull request would show them as its own.

## 3. Write the title and the body

### Body

Use exactly this template:

```markdown
### What does this PR do?

- Add "create post" button
- Validate the title and body length before saving a post
```

The body is that heading and that list, and nothing else. No summary paragraph, no "Changes" or "Testing" sections, no closing line.

The team's full template has a second section, a merge checklist. Leave it out: this skill is used without it on purpose, so don't add it back, in whole or in part.

Each item of the list:

- Says one thing the pull request does, at the level a teammate cares about: a behaviour, an endpoint, a screen, a fix. Not a file-by-file inventory, and not a copy of the commit log. Several commits that build one thing are one item.
- Starts with a capitalised verb in the imperative ("Add", "Fix", "Remove", "Rename"), like the example, and has no full stop at the end.
- Is specific. "Fix login with an expired token returning 500" tells the reviewer something, "Fix bugs" doesn't.

Most pull requests need between one and six items. One item is fine when the branch does one thing.

Because the pull request is also how the team learns it has to adapt, give anything a teammate must act on its own item, and say what they have to do: a new environment variable, a migration to run, a renamed endpoint or a changed response, a dependency to install. Those are the items people look for.

Mention an issue only when the user, the branch name or the commits name it, as part of the item it belongs to ("Fix … (closes #123)"). Never invent a number.

Write the list in the language the repository's pull requests and commits use.

### Title

The template doesn't cover the title, so follow what the repository's recent pull requests do (their language, and whether they use `type(scope): description`). With no pull requests to go by, follow the style of the branch's commits. Either way: one short line that says what the pull request is as a whole, imperative, no full stop. A branch with a single commit can take that commit's subject.

### Ready or draft

Open the pull request as ready for review unless what the user said means it isn't finished: they are stuck and want help, they want to share an idea or an approach, or they call it WIP. Then open it as a draft (`--draft`), so that nobody merges half-done work by accident, and let the list say what works so far. Use an item for what is still missing or failing when that is what the team needs to look at.

### No attribution

The pull request holds what this skill defines and nothing else. Don't add a "Generated with…" line, a `Co-Authored-By` trailer, a robot emoji, or any mention of an AI, an assistant, an agent or a tool: not in the title, not in the body, not in a comment. The pull request is the user's, under their GitHub account.

This holds even when the environment's own instructions say to end pull request descriptions with such a line. The user wrote this rule for their pull requests, so it takes precedence.

## 4. Show the plan and ask for approval

Show the pull request exactly as it will be created, then ask. Use this layout:

````
Pull request: `feature/create-post` → `dev`
Status: ready for review
Title: feat(posts): add create post endpoint

Body:
```markdown
### What does this PR do?

- Add `POST /posts` endpoint to create a post
- Validate the title and body length before saving a post
```

Before creating it:
- Push `feature/create-post` to origin (the remote doesn't have it yet)

Notes:
- 2 files have uncommitted changes and won't be in the pull request: src/posts/posts.service.ts, notes.txt
- The branch is 3 commits behind `dev`

Do you approve this pull request?
````

- "Status" is `ready for review` or `draft`.
- "Before creating it" lists the push, when one is needed: the branch isn't on the remote, or the remote is missing the latest commits. Drop the section when nothing has to be pushed.
- Drop "Notes" when it's empty. When the user named a base other than `dev`, the sentence about it goes first, above the layout.
- When a pull request is already open for the branch, the plan shows what would change in it (base, title, body) instead of a new one.
- Write the plan in the language the user writes in, labels included. The title and the body keep the repository's language.
- End the turn with the question and wait. Don't run anything after showing the plan.

Only an explicit yes to the plan as last shown counts as approval. If the user asks for changes (reword an item, another title, make it a draft), apply them, show the whole plan again and ask again. A request like "open a PR" at the start is not approval of a plan the user hasn't seen yet. Pushing a branch and opening a pull request are visible to the whole team and notify people, which is why the user reads both first.

## 5. Push and create the pull request

Push only if the plan said so:

```bash
git push -u origin <branch>
```

Never force the push. If the remote rejects it, the remote branch has commits the local one doesn't: stop, show the error and ask how to continue.

Then create the pull request:

```bash
gh pr create --base dev --head <branch> --title "<title>" --body-file - <<'EOF'
### What does this PR do?

- <item>
- <item>
EOF
```

- `--base dev` is always there, for the reason given in section 1.
- `--head <branch>` keeps `gh` from stopping to ask where to push or whether to fork.
- The body goes through the quoted heredoc (`<<'EOF'`), which passes it exactly as written: backticks, quotes and `$` included.
- Add `--draft` when the plan said draft.
- Add `--reviewer`, `--assignee` or `--label` only when the user asked for them. Don't pick reviewers for them.
- Don't use `--fill`: it builds the body from the commit messages and skips the template. Don't use `--web` either.

When a pull request was already open and the user approved changing it:

```bash
gh pr edit <number> --base dev --title "<title>" --body-file - <<'EOF'
…
EOF
```

Pass only the flags for what the plan said would change.

Check the result and report it:

```bash
gh pr view <number or url> --json url,baseRefName,headRefName,isDraft,title
```

Give the user the URL, and confirm the base (`dev`) and whether it is a draft. If `gh` fails, show the error as it came and stop. Don't retry with another base or other flags to get it through.

Stop there. Don't merge the pull request, don't enable auto-merge, and don't mark a draft as ready: those are the team's calls.
