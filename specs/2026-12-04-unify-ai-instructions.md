# Unify AI instructions (Claude Code, Continue, AGENTS.md readers)

## Goal

One source of truth for AI instructions in this repo, readable by every tool without files outside the repository:
`AGENTS.md` in the repository root. Claude Code, Continue (VS Code extension, used at home), Codex and Cursor behave the same.

## Decisions (approved)

- `AGENTS.md` starts with a marked block "Global rules (copied from `repos/CLAUDE.md` ...)", non-Notino rules only,
  private-repo variants only, last synced 2026-12-04, kept in sync manually. `~/.claude/CLAUDE.md` does not exist.
- The repo test scope stays in `AGENTS.md` and takes precedence over the global test rules.
- The Notino-only global test bullets ("only unit tests belong in the codebase", "UI behaviour ... covered by QA's e2e automation in a separate repo") are not copied; the repo test scope defines the scope here.
- Rule files move to tool-neutral top-level `ai/rules/` (first proposed as `docs/ai/`, changed by the user); procedures of the three subagents move to `ai/tasks/`. The other tool is Continue; no `.continue/` files are created.
- Claude keeps path-scoped loading through thin `.claude/rules/*.md` files (`paths:` frontmatter + `@` import).
  If imports do not work inside rule files, drop path scoping and import the two always-on rules from `CLAUDE.md`.
- `.claude/agents/*.md` become thin wrappers that point to `ai/tasks/*.md`.
- `.github/copilot-instructions.md` (a leftover from Copilot, not used) only points to `AGENTS.md`; kept, harmless.
- `CLAUDE.md` = `@AGENTS.md` + Claude-only notes. Claude sees the global rules twice (parent `repos/CLAUDE.md` and
  `AGENTS.md`); accepted.
- Not touched: `repos/AGENTS.md`, `repos/CLAUDE.md`, `~/.claude/CLAUDE.md`, application code, tests. No `.continue/`
  files, no symlinks. No commit, no push.

## Scope

Instruction files only (`AGENTS.md`, `CLAUDE.md`, `ai/**`, `.claude/**`, `.github/copilot-instructions.md`).

## Planned changes

| Old                                     | New                                                                                               |
| --------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `AGENTS.md` (pointer)                   | full instructions: global rules block, project, commands, repo test scope, rule index, task index |
| `CLAUDE.md`                             | `@AGENTS.md` + Claude-only notes                                                                  |
| `.claude/rules/*.md` (10, content)      | `ai/rules/*.md` (no frontmatter) + thin `.claude/rules/*.md`                                      |
| `.claude/agents/code-reviewer.md`       | `ai/tasks/code-review.md` + thin agent                                                            |
| `.claude/agents/component-generator.md` | `ai/tasks/new-component.md` + thin agent                                                          |
| `.claude/agents/test-writer.md`         | `ai/tasks/write-tests.md` + thin agent                                                            |
| `.github/copilot-instructions.md`       | "Follow `AGENTS.md`"                                                                              |

## Acceptance criteria

- `AGENTS.md` is self-contained and has no pointer to files above the repository root.
- `CLAUDE.md` has no text duplicated from `AGENTS.md`.
- No rule text exists twice; every rule from the agents exists in `AGENTS.md` or `ai/rules/`.
- Every rule file keeps its content (only `paths:` frontmatter moved to the thin files).
- Any conflict between the two global sources is reported, not resolved silently (none: only one source exists).
