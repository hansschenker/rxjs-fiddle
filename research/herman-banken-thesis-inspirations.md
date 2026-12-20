# Herman Banken's Master's thesis — inspiration for rxjs-fiddle

Research note, 2026-12-20. Prepared with OpenAI ChatGPT (GPT-6).

## Primary sources

Herman Banken, *Debugging Data-Flows in Reactive Programs*, Master's thesis source in [RxFiddle/doc](https://github.com/hermanbanken/RxFiddle/tree/master/doc) (TU Delft). Read its LaTeX source, especially [practices](https://github.com/hermanbanken/RxFiddle/blob/master/doc/chapters/4.practices.tex), [design](https://github.com/hermanbanken/RxFiddle/blob/master/doc/chapters/5.design.tex), [evaluation](https://github.com/hermanbanken/RxFiddle/blob/master/doc/chapters/6.evaluate.tex), [results](https://github.com/hermanbanken/RxFiddle/blob/master/doc/chapters/7.results.tex), [discussion](https://github.com/hermanbanken/RxFiddle/blob/master/doc/chapters/8.discussion.tex), [limitations](https://github.com/hermanbanken/RxFiddle/blob/master/doc/chapters/9.limitations.tex), [implications](https://github.com/hermanbanken/RxFiddle/blob/master/doc/chapters/9.implications.tex), and [conclusion](https://github.com/hermanbanken/RxFiddle/blob/master/doc/chapters/12.conclusion.tex). The thesis source also includes a paper version. This note describes inspected source rather than claiming independent verification of a built PDF.

## Findings from the thesis

1. **Two levels of comprehension**: Data Flow Graph (overview and dependencies) plus Dynamic Marble Diagrams (detail, notifications, lifecycle). A selected flow in the graph drives its detailed temporal view.
2. **Separate description and execution identities**: Observable nodes, Observer/subscription nodes, higher-order observer edges, notifications and metadata are distinct in the original instrumentation protocol (`addObservable`, `addObserver`, `addOuterObserver`, `addEvent`, `addMeta`). The visualizer simplifies a richer internal graph into a readable display graph. Preserve the richer model even if UI collapses it.
3. **Construction-versus-runtime linkage**: the original collector uses prototype patching and proxies, collects method entry/exit, identifies Observable targets/arguments/results during assembly, subscriptions during activation and notifications at runtime. Adapt to RxJS 7.8.2 only after compatibility and behavioural tests; no assumption of universal transparent instrumentation.
4. **Graph and timeline linkage**: a selected Observable/subscription should highlight its execution path and show associated marbles; use source-to-view synchronization and reverse trace navigation. Display identical Observables with consistent identities across reused executions; show distinct subscription instances.
5. **Sharing diagnostics**: multiple subscriptions to one cold Observable can reveal duplicated execution; distinguish Observable reuse from multicasted upstream sharing before suggesting `share`.
6. **Data vs control dependencies**: the limitations chapter explicitly notes that naive graph edges imply value flow even when sources serve timing, duration, termination or toggling. Proposed new edge roles: `data`, `lifetime-control`, `timing-control`, `admission-control`, etc., grounded in known operator semantics rather than inferred solely from notification shape.
7. **Causality and lineage**: the limitations chapter calls for explicit causality, value lineage and subscription durations. Distinguish proven causal parent-child edges from correlational temporal adjacency.
8. **Scalability**: proposed pruning inactive flows, bundling structurally equivalent flows, collapsing by source file/function, searching by operator or value, navigating code↔graph. Marble diagrams become ineffective at high event density; switch to aggregate/filter/table views.
9. **Non-stopping event probes**: conventional breakpoints change time; the thesis discusses simulated breakpoints which record context and continue execution. Future event-based watchpoints should not block the producer; do not claim zero observer effect.
10. **Post-mortem trace playback**: instrumentation and visualization are separate, allowing captured graphs to be loaded later. Design a versioned serializable trace schema with clock/scheduler metadata, bounded buffering and safe value serialization.
11. **User-centred evaluation**: interviews noted `console.log` dependence and confusion around timing and subscriptions. Compare a traditional-console baseline with the same debug tasks. Report results accurately: 111 started the survey; statistically significant faster performance was found for T3, not all four tasks. This does **not** prove every task is faster.

## Decisions for our RxJS 7.8.2 + TypeScript implementation

- Keep runtime event algebra separate from a derived topology model and a simplified graph view.
- Extend FID-03 in a future milestone with **Observable identity**, **subscription/execution identity**, **typed relationship events**, and **observed vs inferred provenance**. Do not conflate stage labels with object identity.
- Retain control-Observable relationship semantics as a separate axis from value-flow edges, connecting to our lifetime, admission, emission, timing, accumulation and segmentation taxonomy.
- Add linked graph ↔ temporal ↔ value ↔ lifetime inspector views in future visualization milestones.
- Make event buffering explicitly bounded and measurement overhead testable.
- Provide a benchmark task showing two subscriptions to a cold source versus deliberate sharing, and a higher-order control-flow task later.
- Keep JVM and cross-language generalizations out of scope. This is an inspiration study, not a source port.

## Prioritization and roadmap mapping

| Priority | Idea | Roadmap |
|---|---|---|
| Immediate | Distinguish observable and subscription identity | FID-03 design note, implement FID-04 |
| Immediate | Notification and lifecycle trace fidelity | FID-06/07 |
| Next | Link higher-order execution edges | FID-08/10 |
| Next | Preserve source graph; generate simplified display graph | FID-10/12 |
| Next | Data vs control edges | FID-10 plus semantic companion |
| Next | Synchronize graph selection with marbles | FID-12/13 |
| Later | Bounded retention, replay and high-volume views | FID-14/15 follow-up |
| Later | Controlled user debugging study | after implementation |

## Most useful guiding statements

**The internal graph must preserve execution truth; the visual graph must communicate understandable structure.**

**Not every Observable dependency transports data. Some Observables control time, admission, or lifetime.**

**A marble diagram shows when; topology shows where; a semantic model explains why.**

## Licence and attribution

The upstream repository provides an MIT licence; no upstream implementation code was copied into this research note. Original work: Herman Banken; ICSE paper with Erik Meijer and Georgios Gousios. This synthesis and recommended adaptations were developed in collaboration with OpenAI ChatGPT (GPT-6) for Hans Schenker's rxjs-fiddle project.
