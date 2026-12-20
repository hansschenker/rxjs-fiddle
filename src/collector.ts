import { tap } from 'rxjs';
import type { MonoTypeOperatorFunction } from 'rxjs';
import type { DebugEvent } from './events';

export const createCollector = () => {
  const events: DebugEvent[] = [];
  let sequence = 0;
  let nextId = 0;
  const trace = <T>(stage: string): MonoTypeOperatorFunction<T> =>
    source => {
      // defer allocates independent hook state for each subscription.
      return defer(() => {
        const subscriptionId = ++nextId;
        const context = () => ({ sequence: ++sequence, stage, subscriptionId });
        return source.pipe(tap<T>({
          subscribe: () => { events.push({ ...context(), kind: 'subscribe' }); },
          next: value => { events.push({ ...context(), kind: 'next', value }); },
          error: (error: unknown) => { events.push({ ...context(), kind: 'error', error }); },
          complete: () => { events.push({ ...context(), kind: 'complete' }); },
          unsubscribe: () => { events.push({ ...context(), kind: 'unsubscribe' }); },
          finalize: () => { events.push({ ...context(), kind: 'finalize' }); }
        }));
      });
    };
  return { trace, snapshot: (): readonly DebugEvent[] => events.slice() };
};
import { defer } from 'rxjs';
