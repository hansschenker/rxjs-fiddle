import { of, map, filter, take, identity } from 'rxjs';
import type { MonoTypeOperatorFunction, Observable } from 'rxjs';
export type Trace = (stage: string) => MonoTypeOperatorFunction<number>;
export const createWorkflow = (trace: Trace = () => identity): Observable<number> =>
  of(1, 2, 3, 4, 5).pipe(
    trace('source'),
    map(value => value * 10),
    trace('map'),
    filter(value => value >= 30),
    trace('filter'),
    take(2),
    trace('take')
  );
