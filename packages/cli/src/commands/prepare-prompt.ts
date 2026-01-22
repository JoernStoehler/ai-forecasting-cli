/**
 * prepare-prompt command
 *
 * Transform event log to LLM prompt (for inspection or manual LLM use)
 */

import fs from 'fs/promises';
import { preparePrompt } from '../engine/index.js';
import { readEventLog } from '../io/eventlog.js';
import { readBundle } from '../io/bundle.js';

export async function preparePromptCommand(
  eventlogPath: string,
  options: {
    bundle?: string;
    model?: string;
    output?: string;
    format?: 'json' | 'text';
  }
) {
  const history = await readEventLog(eventlogPath);
  const bundle = await readBundle(options.bundle || './bundle.json');

  const prompt = preparePrompt({
    model: options.model || 'gemini-2.5-flash',
    systemPrompt: bundle.system_prompt,
    history,
    materials: bundle.materials
  });

  let output: string;
  if (options.format === 'text') {
    // @ts-ignore - we know the structure from engine
    output = prompt.request.contents[0].parts[0].text;
  } else {
    output = JSON.stringify(prompt, null, 2);
  }

  if (options.output) {
    await fs.writeFile(options.output, output, 'utf-8');
    console.error(`Wrote prompt to ${options.output}`);
  } else {
    console.log(output);
  }
}
