/**
 * validate command
 *
 * Validate eventlog/bundle/config file formats
 */

import { assertChronology, sortAndDedupEvents } from '../core/engine.js';
import { readEventLog, writeEventLog } from '../io/eventlog.js';
import { readBundle } from '../io/bundle.js';
import { readConfig } from '../io/config.js';

export async function validateCommand(
  filePath: string,
  options: {
    type?: 'eventlog' | 'bundle' | 'config';
    strict?: boolean;
    fix?: boolean;
    output?: string;
  }
) {
  // Auto-detect type from extension
  const type = options.type || detectType(filePath);

  try {
    if (type === 'eventlog') {
      const events = await readEventLog(filePath);

      if (options.strict) {
        assertChronology(events, []);
        console.error('Chronology check passed');
      }

      if (options.fix) {
        const fixed = sortAndDedupEvents(events);
        await writeEventLog(options.output || filePath, fixed);
        console.error(`Fixed and wrote ${fixed.length} events to ${options.output || filePath}`);
      }

      console.log(`✓ Valid event log: ${events.length} events`);
    } else if (type === 'bundle') {
      const bundle = await readBundle(filePath);
      console.log(`✓ Valid bundle: ${bundle.materials.length} materials`);
    } else if (type === 'config') {
      const config = await readConfig(filePath);
      console.log(`✓ Valid config: model=${config.api.model}, key_env=${config.api.key_env}`);
    }

    process.exit(0);
  } catch (error: any) {
    console.error(`✗ Validation error: ${error.message}`);
    process.exit(1);
  }
}

function detectType(filePath: string): 'eventlog' | 'bundle' | 'config' {
  if (filePath.endsWith('.jsonl')) return 'eventlog';
  if (filePath.endsWith('.md') || filePath.endsWith('.json')) return 'bundle';
  if (filePath.endsWith('.yaml') || filePath.endsWith('.yml')) return 'config';
  throw new Error('Could not detect file type from extension (.jsonl, .md, .json, .yaml, .yml)');
}
