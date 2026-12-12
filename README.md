# my-skills

Personal skills for coding agents, in the open [Agent Skills](https://agentskills.io) format. The same repository installs into Claude Code, Codex, Cursor and Gemini CLI.

## Skills

| Skill | What it does |
|---|---|
| [`atomic-commits`](skills/atomic-commits/SKILL.md) | Reads the uncommitted changes, groups the files into atomic commits, writes a `type(scope): description` message for each, shows the plan and, once approved, runs `git add` and `git commit`. Never adds agent attribution. |
| [`create-pr`](skills/create-pr/SKILL.md) | Opens a pull request for the current branch with the `gh` CLI. The base is always `dev`, never `main`. Reads the branch's commits and diff, writes the title and a `### What does this PR do?` list (the team's template, without the merge checklist), shows the plan and, once approved, pushes the branch if needed and runs `gh pr create`. Never adds agent attribution. Needs the [GitHub CLI](https://cli.github.com), signed in. |

## Install

### Any agent, with `npx skills` (recommended)

Needs Node.js 22.20 or later.

```bash
# every skill, for one agent, in all your projects
npx skills add EliSebastian/my-skills -g -a claude-code

# one skill only
npx skills add EliSebastian/my-skills --skill atomic-commits
```

Check with `npx skills list`.

### Claude Code plugin marketplace

Inside Claude Code:

```text
/plugin marketplace add EliSebastian/my-skills
/plugin install my-skills@my-skills
```

Check with `/plugin`: the repository appears in the **Marketplaces** tab. Skills installed this way are named with the plugin as prefix, for example `/my-skills:atomic-commits`.

### By hand

Copy or link a skill's folder into the agent's skills folder:

```bash
# all your projects
ln -s "$PWD/skills/atomic-commits" ~/.claude/skills/atomic-commits

# one project (commit it to share it with the team)
cp -R skills/atomic-commits <project>/.claude/skills/atomic-commits
```

A link keeps the installed skill in step with this repository, which is handy while writing one.

### Check that it works

Open a new Claude Code session and type `/atomic-commits` or `/create-pr`. The command should autocomplete.

## Repository layout

```text
my-skills/
├── .claude-plugin/
│   ├── marketplace.json     # lists this repository as a Claude Code marketplace
│   └── plugin.json          # makes the repository itself the plugin it offers
├── skills/
│   ├── atomic-commits/
│   │   ├── SKILL.md         # required: metadata and instructions
│   │   └── evals/           # test cases for the skill
│   └── create-pr/
│       ├── SKILL.md
│       └── evals/
└── README.md
```

## Add a skill

1. Create `skills/<name>/SKILL.md`. The folder name becomes the command (`/<name>`): lowercase letters, digits and hyphens only, fewer than 64 characters.
2. Start the file with the YAML block, with `---` on the very first line:

   ```markdown
   ---
   name: <name>
   description: What the skill does, and the phrases you would use to ask for it.
   ---

   # Instructions
   ```

   `name` is the folder name. An agent reads only `name` and `description` at the start of a session, so the description decides when the skill is used.
3. Put scripts the skill runs in `scripts/` and material it reads when needed in `references/`.
4. Add a row to the table above.
5. Check the repository:

   ```bash
   npx skills add . --list      # lists the skills the CLI finds
   claude plugin validate .     # checks the marketplace and plugin files
   ```

For a skill that should run only when called by name (deploys, destructive tasks), add `disable-model-invocation: true` to the YAML block. Claude Code reads that option.
