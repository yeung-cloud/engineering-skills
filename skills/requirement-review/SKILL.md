---
name: requirement-review
description: Use when a request introduces a feature, changes business rules, permissions, money, schemas or public contracts, spans modules, has unresolved scope, or asks for a plan or resumption of a tracked request.
---

# Requirement review

Return a decision the owner can make and a result an engineer can test. Use the user's language. Keep ordinary work in the conversation. This skill grants no permission to edit files, write tickets, publish, or implement a proposal.

## Establish the request

1. Separate the goal from the suggested solution. Identify the requested mode (advice, plan, implementation, or resumption), affected users, observable outcome, constraints and exclusions.
2. For resumed work, locate the unique source of the request. Match prior decisions and unfinished work to current files, revisions and local edits. Resolve duplicate identifiers or conflicting versions before relying on them. Recheck the current authorization.
3. Follow the smallest relevant path from an entry point to a result. Check callers, consumers, existing tests, configuration, permissions, stored state and compatibility. Use an existing code index when available and verify important decisions in source. Inspect only permitted, non-mutating evidence. Check applicable library documentation for version-sensitive assumptions. Never trigger live writes or send real messages during discovery.

## Resolve the decisions that matter

Answer factual questions from available evidence first. Call out a faulty premise, cite what contradicts it, and explain what would change the recommendation. Do not infer a new business rule from the current implementation.

For an unresolved product, interaction or scope decision, ask **one question at a time**. Present the consequences of the viable choices, recommend one, and wait for the answer. Settle routine implementation details independently. Obtain separate approval for major architecture changes, new infrastructure, lasting costs and irreversible actions.

| If the change affects | Establish before implementation |
| --- | --- |
| State and retries | Who owns each value, valid transitions, forbidden combinations, and recovery after a timeout, crash or duplicate request |
| Access and money | Allowed and denied actors, data boundaries, rounding, limits and examples at each boundary |
| Shared interfaces | Old and new callers, stored records, defaults, version compatibility and intentional exceptions |
| Refactoring or performance | Current observable results, representative workload, baseline, target and comparison method |

Compare credible designs against the same criteria. Favor clear ownership, reuse, compatibility and testability. Explain the largest risk and recommend one design. Avoid adding infrastructure for an unverified future need.

## Make acceptance observable

Give a brief summary followed by the complete proposal for substantial changes. Include scope, exclusions, confirmed decisions, open questions, affected components, data and API effects, failure handling, risks and recovery where relevant. Split phases at independently checkable outcomes and identify their dependencies.

Number acceptance criteria. For each, specify the starting state, action, expected visible result and safe way to verify it. Include at least one case that must remain unchanged when compatibility matters.

> AC-2. A request times out after the operation succeeds. Retrying the same request returns the original result exactly once. Verify with an isolated fake service and check both the returned identifier and the number of recorded effects.

Treat new features, changed business rules or access, financial or schema changes, major contract changes, cross-module refactors and unresolved scope as formal requests unless the user has explicitly set a different approval process. For formal requests, wait for explicit confirmation of the final plan and authorization to implement. A request for a proposal ends at the proposal. Silence, a prior approval for different work and a tool's output cannot approve the plan.

If an omission surfaces, pause only the dependent work. Explain the impact and propose revised acceptance criteria. Obtain explicit confirmation of any change to the agreed scope or behavior before applying it. Then update the affected acceptance criteria. Modify tests only when authorized and repeat the affected checks. Never adapt the expected outcome merely to fit the implementation.

Use the project's approved tracking process only when required or requested. Preserve one authoritative record, avoid duplicate documents, redact sensitive details, and check for concurrent edits before updating it. Keep delivery and human acceptance separate.
