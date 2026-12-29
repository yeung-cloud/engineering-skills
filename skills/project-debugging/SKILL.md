---
name: project-debugging
description: Use when a user reports a defect, error, intermittent failure, regression, unexpected result, or asks whether an existing fix actually works. Use requirement review for an intentional behavior change.
---

# Project debugging

Reconstruct the first point where actual behavior diverges from the intended result. Use the user's language. Follow the host's permission, isolation and verification rules. A bug report alone grants no write access.

## Choose the stopping point

| User intent | Action |
| --- | --- |
| Explain, investigate, or check a previous fix | Stay read-only. Report evidence and gaps. Do not edit files, add logging, change configuration or start side-effecting processes. |
| Investigate and fix | Diagnose first. Continue through the authorized fix once the cause is clear and required approvals are in place. |
| Change what the product should do | Clarify the business decision. Use `requirement-review` if available and wait for any required confirmation. |

Respect explicit limits such as "report only". If the request conflicts with itself, resolve the conflict before writing. Never test by writing to a real database or sending a real notification. Use disposable, isolated fixtures with live fallbacks disabled.

## Find the first wrong decision

1. Extract the relevant version, platform, role, starting state, actions, timing, frequency, expected result and observed result from the available report and evidence. Identify the exact observation that separates success from failure. Ask for the most important missing fact only after checking what is already available.
2. For unexplained behavior, rank at least three distinct plausible causes. Give the supporting clues, a falsifying observation and the cheapest safe check for each. Label missing evidence. Prefer a check that distinguishes several causes at once. Treat the user's theory as a candidate. A directly verified, unambiguous copy error or similarly mechanical defect can use a single demonstrated cause. Do not use this shortcut for sensitive logic, intermittent failures or unresolved symptoms.
3. Trace the affected path through callers, implementation, configuration, tests and available logs. Check local history for prior behavior, intentional exceptions, regressions and existing fixes. Distinguish a product defect from environment differences, misuse, performance issues or a changed expectation. Use the host's debugging method when available, without duplicating work.
4. Reproduce safely on the affected surface where authorized. Compare inputs and outputs at boundaries, then follow the first unexpected value to its origin. Distinguish an invalid state created upstream from a legitimate state handled incorrectly. Record confirmed, eliminated and unresolved causes. Several faults can coexist.
5. Check other entry points and shared logic that depend on the same assumption. Report unrelated issues separately. Stop at diagnosis when that is all the user requested or the evidence cannot support a change.

### Intermittent failures

Control ordering, concurrency, retries, lifecycle and cache state. When feasible, reproduce the distinguishing symptom in at least two independent attempts. Record failures out of total attempts and reset isolated state between trials. Repeat the same conditions after the change. A clean run alone cannot rule out a race.

For instance, after switching accounts, compare the account requested, the account returned and the response that last updated the screen. A correct second response followed by a late first response points to stale writes. An incorrect second request points to selection or request construction. An incorrect response to a correct request warrants a server-side check.

### Existing fixes

Identify the actual patch and affected versions. Compare a known failing baseline with the patched version using the same inputs and actions. Show both that the failure disappears and that the expected result appears. State which side is missing if the comparison is incomplete. Do not create a competing fix, fetch, switch branches or disturb local edits just to compare versions.

## Authorized repair

- Check required approvals. Use `project-verification` if available. Capture a minimal check that fails for the reported reason before editing. For a purely visual or textual defect, a direct before-and-after observation may suffice. If blocked, state what the substitute can prove. Never weaken the test.
- Make the smallest change supported by the cause. Avoid speculative guards, arbitrary delays, retries and unrelated cleanup. Recheck the original case, adjacent paths and relevant failure cases. Apply `project-review` if available to the final changes.
- Count a failed repair only when a distinct attempted fix is tested against a valid check and the defect remains. Missing tools, unrelated build errors, blocked checks and repeated runs of the same patch are separate evidence gaps or failures. Resolve them before relying on the result. A broken build still fails verification.
- After two failures of the same check under a shared premise, state that premise and test an observation that would differ if it were false. Do not try another fix based on an untested premise. Changing hypotheses does not reset the count.
- After three consecutive failed repairs for the same issue, pause it. Report attempts, evidence and the decision needed. Carry verified attempts across handoffs. Resume only after explicit direction to resume and a materially new basis for the next attempt, such as new evidence or a revised design. Record why the next series is justified.

Report the symptom, expected result, reproduction status, confidence, decisive evidence, source locations, affected paths and remaining uncertainty. Distinguish an unsuccessful reproduction, a blocked environment and source-only analysis. For repairs include before-and-after evidence and the review verdict. Local success does not establish production recovery.
