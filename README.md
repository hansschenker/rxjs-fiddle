# RxJS Fiddle — Making Reactive Computation Visible

A modern reimagining of RxFiddle using RxJS 7.8.2 and strongly typed TypeScript.

**rxjs-fiddle — Observe what happens.**

**[rxjs-debugger-782](https://github.com/hansschenker/rxjs-debugger-782) — Understand why it happens.**

## Purpose

Observe reactive workflows through typed runtime events, topology graphs, marble diagrams, value tracing and subscription lifetime inspection. Provide a reusable observation engine independently of the semantic debugger.

## Technical direction

RxJS 7.8.2, strict TypeScript, functional class-free application architecture, Vite, Web Components, RxJS-first MVU, Vitest, TestScheduler and fast-check. These are planned technologies, not installed dependencies.

Distinguish description, composition, activation, execution and termination. Make scheduling, cancellation and sharing explicit. Preserve application behaviour during instrumentation and exclude debugger-internal workflows from tracing.

## Roadmap

See [Implementation roadmap](ROADMAP.md).

## Historical inspiration

The project name acknowledges [RxFiddle](https://github.com/hermanbanken/RxFiddle) and the ICSE 2018 paper [Debugging Data Flows in Reactive Programs](https://gousios.org/pub/debugging-dataflows-in-reactive-programs.pdf) by Herman Banken, Erik Meijer and Georgios Gousios.

This is an independent proposed implementation, not an official continuation or fork. Review the original licence before reusing source code.

## Acknowledgements

Project direction and conceptual collaboration: Hans Schenker and OpenAI ChatGPT (GPT-6.2). The initial architecture, roadmap and documentation were developed with ChatGPT as an AI research and development collaborator, December 2026.

## Status

Planning stage; no implementation or verification completed.
