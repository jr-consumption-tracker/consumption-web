@AGENTS.md

# Claude Code additions

- `.claude/rules/*.md` are thin files that import `ai/rules/*.md` and load automatically by path
  (`paths:` frontmatter). Edit the rule text in `ai/rules/`, never in `.claude/rules/`.
- Subagents in `.claude/agents/` wrap the procedures in `ai/tasks/`: use `test-writer` to write tests,
  `code-reviewer` to review code, `component-generator` to create a component.
- Claude also loads the parent `repos/CLAUDE.md`, so the global rules appear twice; they are the same text.
