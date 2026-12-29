# Engineering Skills

English · [简体中文](README.zh-CN.md) · [Runnable example](#replay-a-bug) · [MIT](LICENSE)

Four [Agent Skills](https://agentskills.io/specification) for coding agents. Turn a feature request into testable criteria, trace a bug to the first wrong action, verify the fix, and review the change. Each skill works on its own.

## Install in one command

For [Codex](https://developers.openai.com/codex/skills/), open a terminal in **the project where you want to use the skills**. You need Git and Node.js 22.20.0 or later with `npx`. If you already have skills with these names, compare them first. This command skips prompts and can replace local copies.

```sh
npx --yes skills@1.13.1 add yeung-cloud/engineering-skills --agent codex --project --yes --no-telemetry
```

The [Skills CLI](https://github.com/vercel-labs/skills) installs all four skills in `.agents/skills/` and records the source repository and commit in `skills-lock.json`. This command targets the current project and disables CLI telemetry. To install only the debugging skill, append `--skill project-debugging`.

Open the project in Codex, type `$`, and select `project-debugging`. Try this read-only prompt.

> Investigate only. I switch from A to B. I briefly see B, then an older screen. Is the API returning the wrong account? What should I check before changing code?

<details>
<summary>Manual installation or another agent</summary>

[Download the repository](https://github.com/yeung-cloud/engineering-skills/archive/refs/heads/main.zip) and unzip it. Copy the individual folders inside [skills/](skills/) to the directory your client scans. Keep each folder name and its `SKILL.md`.

For Codex, choose either `.agents/skills/` in the project or `~/.agents/skills/` for your account. For example, the project path for one skill is `.agents/skills/project-debugging/SKILL.md`. Check that each selected name appears once. The Markdown files themselves need no Node.js runtime.

</details>

## Choose a skill

| Skill | Try asking | What to look for |
| --- | --- | --- |
| [`requirement-review`](skills/requirement-review/SKILL.md) | Design a retry for a timed-out export. It must never create two files. Wait for approval. | One decision at a time and numbered acceptance criteria covering duplicate requests. |
| [`project-debugging`](skills/project-debugging/SKILL.md) | Investigate why the previous account reappears. Leave files untouched. | Competing explanations, the first incorrect action and the evidence still needed. |
| [`project-verification`](skills/project-verification/SKILL.md) | Compare the old and new export before claiming a speedup. | Matching inputs, row counts, values and order before timing comparisons. |
| [`project-review`](skills/project-review/SKILL.md) | Review this configuration change. Which callers rely on the removed default? | Concrete failure cases, affected callers, a verdict and any missing checks. |

## Replay a bug

**Why does the screen switch back to A?** We gave an agent using `project-debugging` the [original rendering function](examples/account-switch.mjs#L4-L9) and this trace. Only the most recent selection should render.

```text
select A #1 -> select B #2 -> resolve B #2 -> render B #2 -> resolve A #1 -> render A #1
```

The agent singled out the last `render A #1`. The function renders every response, even after a newer selection. The trace alone cannot confirm what the API returned. The agent suggested checking the **entire render history**, then testing a per-view request counter, including a return to A.

We ran [a local replay](examples/account-switch.mjs) with controlled promises. From the downloaded repository root, run this command. It uses no network, model or external packages.

```sh
node examples/account-switch.mjs
```

All selections happen before the first response. Each number identifies a request.

| Selection | Response order | Original render history | With the latest-request check |
| --- | --- | --- | --- |
| A → B | 2, 1 | B #2 → A #1 | B #2 |
| A → B | 1, 2 | A #1 → B #2 | B #2 |
| A → B → A | 2, 3, 1 | B #2 → A #3 → A #1 | A #3 |

The second case ends on the right account but briefly shows the wrong one. In the third, checking only the account name still lets A #1 overwrite A #3. All three cases passed twice with fresh state on Node.js 22.23.1. This demonstrates one diagnosis and a regression check. It measures neither model accuracy nor production performance.

**Installation check.** On Linux with Codex CLI 0.180.0, separate clean directories showed 0 of these skills before installation, 1 with the single-skill option and 4 with the full command. All four installed files matched the source byte for byte.

## Boundaries

The skills contain English instructions and ask the agent to reply in your language. They install no hooks or background jobs and grant no permissions. Your project supplies build and test commands. Keep real databases read-only, use disposable fixtures for writes and avoid live notifications. Only request an independent review when authorized. The reviewer reports findings and stops.

## Acknowledgments

[pstack](https://github.com/cursor/plugins/tree/main/pstack) and [Superpowers](https://github.com/obra/superpowers) inspired the emphasis on testing assumptions, reproducing failures and checking outcomes. Neither project is required.

## License

[MIT](LICENSE). Copyright (c) 2026 Engineering Skills contributors.
