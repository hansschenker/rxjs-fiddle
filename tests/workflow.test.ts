import { describe, it, expect } from 'vitest';
import { throwError } from 'rxjs';
import { createCollector } from '../src/collector';
import { createWorkflow } from '../examples/01-basic-workflow/workflow';
describe('explicit observation baseline', () => {
  it('preserves output and synchronous cancellation', () => {
    const collector = createCollector();
    const workflow = createWorkflow(collector.trace);
    expect(collector.snapshot()).toEqual([]);
    const run = (source: typeof workflow) => {
      const result: (number | string)[] = [];
      source.subscribe({ next: value => result.push(value), complete: () => result.push('complete') });
      return result;
    };
    expect(run(workflow)).toEqual([30, 40, 'complete']);
    expect(run(createWorkflow())).toEqual([30, 40, 'complete']);
    const events = collector.snapshot();
    expect(events.flatMap(e => e.stage === 'source' && e.kind === 'next' ? [e.value] : [])).toEqual([1,2,3,4]);
    expect(events.some(e => e.stage === 'source' && e.kind === 'unsubscribe')).toBe(true);
    expect(events.filter(e => e.stage === 'take' && e.kind === 'complete')).toHaveLength(1);
    workflow.subscribe();
    expect(new Set(collector.snapshot().filter(e => e.stage === 'source' && e.kind === 'subscribe').map(e => e.subscriptionId)).size).toBe(2);
  });
  it('preserves errors', () => {
    const collector = createCollector();
    const failure = new Error('sample');
    let observed: unknown;
    throwError(() => failure).pipe(collector.trace('error')).subscribe({ error: e => { observed = e; } });
    expect(observed).toBe(failure);
    expect(collector.snapshot().some(e => e.kind === 'error' && e.error === failure)).toBe(true);
  });
});
