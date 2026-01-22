/**
 * JSONL event log I/O
 *
 * Read and write event logs in JSONL format (one JSON object per line)
 */

import type { EngineEvent } from '../engine/types.js';

// TODO: Implement
export async function readEventLog(filePath: string): Promise<EngineEvent[]> {
  throw new Error('Not implemented');
}

export async function writeEventLog(filePath: string, events: EngineEvent[]): Promise<void> {
  throw new Error('Not implemented');
}
