/**
 * JSONL event log I/O
 *
 * Read and write event logs in JSONL format (one JSON object per line)
 */

import fs from 'fs/promises';
import { EngineEventSchema } from '../engine/schemas.js';
import type { EngineEvent } from '../engine/types.js';

export async function readEventLog(filePath: string): Promise<EngineEvent[]> {
  const content = await fs.readFile(filePath, 'utf-8');
  const lines = content.trim().split('\n').filter(line => line.trim());
  const events = lines.map(line => JSON.parse(line));

  // Validate each event
  return events.map((event, idx) => {
    const result = EngineEventSchema.safeParse(event);
    if (!result.success) {
      throw new Error(`Invalid event at line ${idx + 1}: ${result.error.message}`);
    }
    return result.data;
  });
}

export async function writeEventLog(filePath: string, events: EngineEvent[]): Promise<void> {
  const lines = events.map(event => JSON.stringify(event));
  await fs.writeFile(filePath, lines.join('\n') + '\n', 'utf-8');
}
