---
name: project-review
description: Use for a read-only code or change review, impact analysis, independent cross-check, delivery assessment, or re-review of a fix. Covers Git changes, standalone files and unversioned configuration.
---

# Project review

Start with scope, expected behavior, available baseline and authority. Use the user's language. For a manual review, stay read-only. Use matching existing evidence and leave files, indexes, repository state and services untouched. Avoid commands that generate artifacts. Only an authorized implementation or repair task can change code. Keep real databases read-only, avoid live notifications, and redact secrets and personal data.

## Decide your role first

- As an **independent reviewer**, apply the same stopping rule to standard, substitute and deep reviews. Inspect only the supplied scope and allowed evidence. Return findings and gaps to the primary reviewer. Never delegate, start another review, invoke a model CLI, run a service, edit, publish, or trigger external effects. Stop after reporting.
- For **impact analysis only**, follow the affected behavior and report the impact categories below. Stop there unless the user asked for a full review.
- As the **primary reviewer**, own the checklist, evidence, review assignments, reconciliation and final verdict. Do not transfer decision authority to a tool or another reviewer.

## Establish the baseline

| Available evidence | Review method |
| --- | --- |
| Git history | Check the requested local base, committed changes, staged and unstaged changes and new files within scope. For branch comparisons use verified local references and their merge base. Keep unrelated working changes separate. |
| No Git, trusted before snapshot | Identify each file and version. Compare complete before and after contents, including additions and deletions. Use an in-memory diff and equivalent scope-specific checks. Record the comparison method and coverage. |
| Current files only | Review current content, consumers and relevant contracts. Make no claim about regressions, preservation or change attribution. If the request requires a comparison, mark that evidence missing. |

Apply the same risk tier without Git. Use an available local checker that accepts explicit paths and change counts, or inspect the equivalent risk checklist directly with evidence. Never create a repository, fabricate a baseline or stage files for review. A Git-only tool is inapplicable outside Git. Explain any unavailable coverage. A failed applicable check still counts as a failure.

## Scope the checks

**Light** covers low-risk copy and presentation changes. Compare the result with the request and inspect the relevant output.

**Standard** also covers ordinary fixes, interfaces and feature work. Inspect the full authorized scope and these seven areas. Use the project's applicable checks and `project-verification` when available.

1. Correct behavior, invalid inputs and edge values.
2. Error handling and recovery.
3. Concurrency, ordering and resource cleanup.
4. Access boundaries, input handling and sensitive information.
5. Performance, unnecessary work and repeated queries.
6. Direct and indirect consumers, compatibility and data contracts.
7. Test sensitivity, realistic failure cases and neighboring behavior.

**Deep** includes money, payments, business metrics, authorization, data separation, migration, concurrency, transactions, core agent workflows and cross-module refactors, even for a single line. Add relevant defensive checks, isolated end-to-end evidence, extreme and failure cases, retry safety and independent review. Explain inapplicable checks. Never lower the tier because a tool or reviewer is unavailable.

Use the affected runtime for UI evidence. Check web pages in a browser, mini programs in their platform tools, and device-dependent features on appropriate hardware. A browser preview cannot establish a device-specific result. For read-only review, use matching existing evidence or record the gap.

## Test the assumption behind the change

State what must be true for the change to be safe. Find a concrete counterexample, such as an old client missing a field, a duplicate request or an out-of-order response. Trace applicable consumers, serialized fields, historical data, cache keys, background jobs, dynamic references, feature flags and authorized exceptions. Verify against source and permitted evidence.

Separate confirmed effects, effects ruled out with evidence, and unverified paths. A search with no matches cannot establish safety. Distinguish reproduced defects, defects provable from source, and risks that still need evidence.

## Coordinate independent checks once

Only the primary reviewer may request an independent pass, and only when authorized. A required review does not grant permission to call a model, use paid services, or disclose source. Only use a model CLI for reviews the user has explicitly authorized it to perform. A general request to develop or review grants no delegation rights. When an assignment is withdrawn, cancel only its own outstanding work. Verify that writes have stopped and reconcile existing edits before any authorized takeover. If uncertain, block overlapping writes.

- Use one independent read-only pass per target, revision, scope and evidence set. A substitute review can satisfy a deep review if it was independent and covered the required risks. Reuse qualifying evidence. Request only missing or affected coverage when the scope, risk or changes warrant it.
- Supply the sanitized request, approved plan, acceptance criteria, limited diff or current files, and read-only and isolation constraints. Do not reveal the primary conclusions. Tell the reviewer to return evidence directly and stop.
- Validate each finding independently, group shared causes and record why false positives were excluded. If independent coverage is required but unavailable, report the gap. Self-review cannot fill it.

On a fix, recheck the original failure, adjacent paths and final diff. Check for weakened assertions or new regressions. Invalidate evidence affected by later edits. Keep unrelated historical issues separate and flag anything that affects acceptance.

## Deliver the verdict

Lead with actionable findings ordered by severity. Give the location, trigger, effect, evidence and recommended change. Even with no findings, state what was checked. Use the first matching outcome, translated into the user's language.

1. **Fail** if a required check failed, acceptance is violated, or a serious or medium defect remains.
2. **Insufficient evidence** if a required check, baseline, runtime, test or independent pass lacks adequate evidence. Skipped or zero required tests count as missing.
3. **Conditional pass** if every required check and criterion passed and only documented, non-blocking low risks remain.
4. **Pass** if all applicable requirements have evidence and no defect remains. Human acceptance remains with the user.

Summarize actual checks, test counts, scope, retained risks and unresolved questions. Finish with what was not checked or could not be confirmed. Never present tool selection, a checklist or a command invocation as a completed review.
