---
name: project-verification
description: Use before changing behavior, when designing regression checks, verifying a fix, measuring performance, comparing refactors or visual changes, and before reporting that work is complete.
---

# Project verification

Match each claim to evidence from the relevant version, environment and user path. Use the user's language. The task and host rules determine which checks may run. A review-only request permits read-only inspection and matching existing evidence, without creating test artifacts.

## Plan checks before edits

- Record the authorized scope, baseline, existing local changes, new files, entry points and acceptance criteria. Use the actual project scripts and CI configuration to identify meaningful checks. Without version control, record a reliable before snapshot in memory where possible. A hash verifies identity but cannot reconstruct missing content.
- For each criterion, choose a concrete input, expected outcome, risk, observation and failure signal. Prefer an existing test near the public boundary. Fill relevant gaps within the permitted scope. Verify each independent unit when ready and repeat affected checks against the final changes.
- Inspect setup and teardown before running anything. Check endpoints, environment overrides, credentials, database sources, migrations, mounted paths, proxies, network fallbacks, background jobs, message delivery and paid calls. Never run an unaudited suite.
- Treat every real database as read-only. A local address, test label or rollback does not establish isolation. Permit test writes only in a verified independent, disposable environment containing no real business data. Block live fallbacks and real notifications. If isolation is uncertain, use offline fixtures, restricted mocks or read-only evidence and describe the missing coverage.
- Start only authorized, isolated processes. Clean up only resources created by this run and confirm cleanup. Preserve user processes, edits and data.

## Choose evidence by task

| Task | Check |
| --- | --- |
| Bug fix | Exercise the reported input before and after the change. Confirm the first failure matches the symptom and the same check passes afterward. Include neighboring behavior. |
| New behavior | Derive expected values from the agreed contract. Pair positive and negative cases. Check that the test actually reaches the target logic and observes its result. |
| Refactor | Compare the same inputs on both versions. Include errors, missing values, order, pagination, rounding, permissions and observable effects where relevant. Report each difference. Unapproved behavior changes fail. |
| Performance | Reproduce the bottleneck. Keep environment, data, load, concurrency and cache conditions comparable. Verify actual work, result contents, counts and error rates before comparing timings. |
| UI change | Compare the same data, viewport, state and interactions. Check intended changes and unaffected regions, including empty and error states when relevant. Do not replace the baseline to make a comparison pass. |

A regression test that already passes on the faulty behavior, fails during setup, or checks only a value supplied by its own mock cannot demonstrate the fix. Keep existing assertions intact. Use a focused executable comparison or direct observation when it is more representative.

For a formal performance comparison, alternate versions and normally take at least five samples per version. Report sample counts, medians, spread and end-to-end time. Missing rows, failed operations and skipped work invalidate a speedup. Treat small differences inside normal variation as inconclusive. State limits of smaller samples.

## Match the runtime

Use the narrowest relevant checks, then exercise the real affected surface. For shared behavior include other affected callers. Follow the project's required tools and risk tiers, from a direct observation for a confirmed typo to independent evidence for high-risk changes. Report stale entry points and unmet prerequisites.

- For **web or mobile web**, test interactions in a browser at the relevant viewport. Automate critical journeys where authorized. A loaded page or a mocked API proves only the observed scope.
- For **mini programs**, use the platform's developer tools for application paths. Use an appropriate physical device for capabilities the simulator cannot establish. A desktop browser alone cannot validate platform lifecycle, authorization or device APIs.
- For **native clients and devices**, use the corresponding runtime, emulator or hardware. Label device-only checks separately.
- For **services and libraries**, check public inputs, outputs, error contracts and observable effects. Use isolated integration tests where boundaries matter. Verify the tested build, actual test counts and fresh coverage reports.
- For **CLI and agent workflows**, exercise entry points, routing, tool selection, refusals, failures and final effects. Use inert fixtures for external writes. Distinguish a simulated decision from an actual host session.
- For **instructions and configuration**, check syntax and discovery, compare protected settings and exercise representative requests, including a negative control. Text matching alone cannot establish runtime behavior.

For sensitive paths, check allowed and denied scopes, precision and limits, retries, concurrency, idempotency and recovery as applicable. Run suitable build, lint, type, static, architecture and coverage checks on the affected implementation. A configured dependency is no evidence that its check ran.

## Report what ran

Map each claim to a target, environment, sanitized command or action, exit status, assertion, test counts and relevant evidence location. Separate passed, failed, skipped, blocked, unrun and inapplicable checks. Record why a check could not run, the substitute used and the remaining gap.

A failed required assertion is a failure. Missing, skipped or zero required tests leave a gap. Compilation, stale reports and passing mocks cannot establish the full workflow. Report local, simulated, integrated, device and production evidence separately. Provide the evidence to the primary reviewer without starting another review.
