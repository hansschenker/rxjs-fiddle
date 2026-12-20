# Implementation roadmap

All milestones are proposed and pending. Work in batches of approximately three milestones, with an insight review after each batch.

## Observation engine — rxjs-fiddle

| ID | Milestone | Verification / deliverable |
|---|---|---|
| FID-01 | RxFiddle architecture and licence analysis | Source inventory, licence obligations and reuse decision |
| FID-02 | RxJS 7.8.2 instrumentation possibilities | Compare explicit wrappers, lift and subscription boundaries |
| FID-03 | Strongly typed debugging event algebra | Discriminated unions, exhaustive handling, compile-time tests |
| FID-04 | Observable and subscription identity | Distinguish description identity from execution identity |
| FID-05 | lift() instrumentation | Verify operator boundaries and document coverage gaps |
| FID-06 | Notification tracing | Trace next/error/complete without altering order |
| FID-07 | Subscription and lifetime tracing | Verify cancellation, synchronous termination and teardown |
| FID-08 | Higher-order computation tracing | Verify inner identities and overlap/replacement/queue/ignore behaviour |
| FID-09 | Scheduler and temporal tracing | Verify virtual and real clock distinctions |
| FID-10 | Reactive topology reconstruction | Reconstruct observed edges, distinguish sharing from independent execution |
| FID-11 | Reactive debugger state management | Pure reducer, scan, explicit sharing and initial state |
| FID-12 | Interactive graph visualization | Typed DOM/Web Components, inspect nodes and subscriptions |
| FID-13 | Runtime marble visualization | Display notifications, activation and cancellation against a time axis |
| FID-14 | Integrated observation engine | End-to-end examples, behavioural equivalence and overhead assessment |
| FID-15 | Public event contract and integration | Versioned interface, documented limitations and semantic debugger adapter |

## Complementary semantic engine — rxjs-debugger-782

These are proposed companion milestones, not changes to that repository's existing roadmap.

| ID | Milestone | Verification / deliverable |
|---|---|---|
| SEM-01 | Semantic state reconstruction | Compare inferred state with controlled reference implementations |
| SEM-02 | Strategy and policy explanations | Explain decisions using validated operator rules |
| SEM-03 | Semantic verification engine | Compare runtime traces with behavioural and temporal specifications |
| SEM-04 | Integrated semantic debugger | Consume the observation engine contract and display evidence-backed explanations |

## Architecture

Application → instrumentation → Observable<DebugEvent> → reactive debugger model → topology, marble, value and lifetime views.

The semantic debugger consumes the same versioned event contract to interpret behaviour. Keep observed events distinct from inferred states and decisions.

## Engineering constraints

- Pin RxJS 7.8.2; strict TypeScript; use type aliases, discriminated unions and pure functions where practical.
- Arbitrary runtime payloads and errors are unknown unless validated; compile-time types do not survive erasure.
- Distinguish workflow description, composition, activation, execution and termination.
- Make time, cancellation, sharing, event ordering and ownership explicit.
- Do not assume lift() exposes closure-local state or every subscription boundary.
- Avoid additional application subscriptions, altered scheduling, recursive instrumentation and unbounded retention.
- Verify instrumented versus uninstrumented traces, including synchronous reentrancy, errors, teardown, higher-order cancellation and shared execution.
- Review original licence before any source reuse.

## Batch workflow

For each milestone: specify intention and scope; inspect source evidence; design; implement; verify; document limitations and insights; mark complete only after verification.

First session: FID-01, FID-02, FID-03. Subsequent sessions: FID-04–06, FID-07–09, FID-10–12, FID-13–15. Semantic milestones follow or proceed independently once the event contract is sufficiently stable.

## Attribution

Roadmap prepared in collaboration with Hans Schenker and OpenAI ChatGPT (GPT-6.2), December 2026. Historical inspiration: RxFiddle by Herman Banken, Erik Meijer and Georgios Gousios (ICSE 2018).

## Session 01 status

FID-01: initial architecture and MIT licence review committed; deeper visualization source review pending. FID-02: explicit tap/defer baseline committed; runtime verification pending. FID-03: event algebra, runnable example and tests committed; typecheck and test execution pending. Scope: RxJS 7.8.2 and TypeScript only, no JVM. Run npm install, npm run typecheck, npm test, npm run example. Do not mark milestones complete until verification succeeds. Stop before FID-04.
