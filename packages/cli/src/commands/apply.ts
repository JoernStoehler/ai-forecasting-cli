/**
 * apply command
 *
 * Validate and append events to event log
 */

import { sortAndDedupEvents, coerceEngineEvents, assertChronology } from '../engine/index.js';
import { readEventLog, writeEventLog } from '../io/eventlog.js';

export async function applyCommand(
  eventlogPath: string,
  commandsPath: string,
  options: {
    output?: string;
    inPlace?: boolean;
  }
) {
  const history = await readEventLog(eventlogPath);

  let additions;
  if (commandsPath === '-') {
    // Read from stdin
    const stdin = await new Promise<string>((resolve) => {
      let data = '';
      process.stdin.on('data', chunk => data += chunk);
      process.stdin.on('end', () => resolve(data));
    });
    const lines = stdin.trim().split('\n').filter(line => line.trim());
    additions = lines.map(line => JSON.parse(line));
  } else {
    additions = await readEventLog(commandsPath);
  }

  console.error(`Loaded ${history.length} existing events, ${additions.length} new events`);

  // Validate and normalize
  const validatedAdditions = coerceEngineEvents(additions, commandsPath);

  // Check chronology
  assertChronology(history, validatedAdditions);

  // Merge
  const merged = sortAndDedupEvents([...history, ...validatedAdditions]);
  console.error(`Merged result: ${merged.length} events (${merged.length - history.length} net new)`);

  const outputPath = options.inPlace ? eventlogPath : options.output;

  if (outputPath) {
    await writeEventLog(outputPath, merged);
    console.error(`Wrote to ${outputPath}`);
  } else {
    // Output to stdout as JSONL
    for (const event of merged) {
      console.log(JSON.stringify(event));
    }
  }
}
