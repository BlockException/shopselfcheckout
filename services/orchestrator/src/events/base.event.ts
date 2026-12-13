import { randomUUID } from 'node:crypto';

export abstract class BaseEvent {
  public readonly eventId: string;
  public readonly aggregateId: string;
  public readonly aggregateType: string;
  public readonly eventType: string;
  public readonly timestamp: Date;
  public readonly version: number;
  public readonly metadata: Record<string, unknown>;

  constructor(
    aggregateId: string,
    aggregateType: string,
    eventType: string,
    timestamp: Date,
    metadata: Record<string, unknown> = {},
    version = 0
  ) {
    this.eventId = randomUUID();
    this.aggregateId = aggregateId;
    this.aggregateType = aggregateType;
    this.eventType = eventType;
    this.timestamp = timestamp;
    this.version = version;
    this.metadata = metadata;
  }
}
