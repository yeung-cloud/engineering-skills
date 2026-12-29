# Engineering Skills

Four standalone skills for coding agents. Use them to turn a request into acceptance criteria, reproduce a bug, verify a change, or review its effects. Each skill is an English Markdown file. The agent can respond in the user's language.

## Pick a skill

| When you need to... | Skill | What to expect |
| --- | --- | --- |
| Agree on a change before editing | [`requirement-review`](skills/requirement-review/SKILL.md) | One unresolved decision at a time, a recommended design and testable acceptance criteria |
| Find why a result is wrong | [`project-debugging`](skills/project-debugging/SKILL.md) | A reproducible symptom, competing explanations and evidence for the first incorrect step |
| Check that the change works | [`project-verification`](skills/project-verification/SKILL.md) | A comparison on the affected runtime, test counts and explicit coverage gaps |
| Find regressions before delivery | [`project-review`](skills/project-review/SKILL.md) | Prioritized findings, a verdict and any unverified assumptions |

## Install

Download and unpack this repository. Copy the **individual directories inside** [skills](skills/) into your agent's skill directory. Install one skill or all four. Preserve each directory name and its `SKILL.md`. If a name is already installed, compare the two copies before replacing anything.

For [Codex](https://developers.openai.com/codex/skills/), choose one scope. Use `.agents/skills/` inside a project for that project, or `~/.agents/skills/` for your own account. For example, a project installation looks like this.

```text
your-project/
  .agents/
    skills/
      project-debugging/SKILL.md
      project-review/SKILL.md
      project-verification/SKILL.md
      requirement-review/SKILL.md
```

Open the project's skill selector and check that each installed name appears once. In Codex, type `$` and select the skill. For another client that reads [Agent Skills](https://agentskills.io/specification), follow that client's discovery and invocation instructions.

## Try it without touching a project

Select `project-debugging` and send this fictional report.

> Investigate only. Do not edit files or run commands. I switch from account A to B. The screen displays B, then changes back to A. Both requests included the correct account. The response for B arrived first. What should I check next?

A useful answer separates a possible late update from a confirmed cause. It should ask for, or identify, the evidence that connects the last response to the last screen update. It should leave the project untouched.

## Example prompts

- **Plan**

  "Design a retry for a timed-out export. It must never create two files. Give me numbered acceptance criteria and wait for approval."
- **Debug and repair**

  "Reproduce the lost final row using the local fixture. Fix the confirmed cause, then rerun the same check. Keep the output format unchanged."
- **Verify**

  "Compare the old and new export on the same input. Verify all rows and ordering before reporting timings."
- **Review**

  "Review these two configuration snapshots without editing anything. Which callers rely on the removed default?"

## Boundaries

These files are instructions. They install no hooks, run no background jobs and grant no permissions. They require no private service, fixed model or additional skill pack. Follow the host's permissions and the project's rules. Supply the project-specific build, test and review commands separately.

Use disposable fixtures for writes and keep real databases read-only. Never send a live notification to demonstrate a workflow. Ask for independent review only when authorized. If required evidence cannot be obtained, report the gap. An independent reviewer returns findings to the primary reviewer and stops.

## Acknowledgments

The workflows draw on ideas from [pstack](https://github.com/cursor/plugins/tree/main/pstack) and [Superpowers](https://github.com/obra/superpowers), especially checking assumptions, reproducing failures and verifying outcomes. Neither project is required.

## License

[MIT](LICENSE). Copyright (c) 2026 Engineering Skills contributors.
