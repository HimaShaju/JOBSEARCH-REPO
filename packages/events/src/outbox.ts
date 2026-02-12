// Placeholder outbox helper for reliable event publishing.

export interface OutboxEvent {
  id: string;
  type: string;
  payload: unknown;
}

export function enqueueOutboxEvent(event: OutboxEvent): void {
  // Persist to outbox storage in later iterations.
}

