type EventContext = Readonly<{ sequence: number; stage: string; subscriptionId: number }>;
export type DebugEvent = EventContext & (
  | Readonly<{ kind: 'subscribe' | 'complete' | 'unsubscribe' | 'finalize' }>
  | Readonly<{ kind: 'next'; value: unknown }>
  | Readonly<{ kind: 'error'; error: unknown }>
);
