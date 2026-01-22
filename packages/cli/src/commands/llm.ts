/**
 * llm command
 *
 * Call LLM to generate new events from current event log
 */

import { createEngine } from '../engine/index.js';
import { createNodeForecaster } from '../engine/adapters/geminiNodeForecaster.js';
import { readEventLog, writeEventLog } from '../io/eventlog.js';
import { readBundle } from '../io/bundle.js';
import { readConfig } from '../io/config.js';

export async function llmCommand(
  eventlogPath: string,
  options: {
    config?: string;
    bundle?: string;
    temperature?: number;
    seed?: number;
    maxEvents?: number;
    output?: string;
  }
) {
  const history = await readEventLog(eventlogPath);
  const config = await readConfig(options.config || './config.yaml');
  const bundle = await readBundle(options.bundle || config.materials.bundle);

  const apiKey = process.env[config.api.key_env];
  if (!apiKey) {
    throw new Error(`${config.api.key_env} environment variable not set`);
  }

  const forecaster = createNodeForecaster({
    apiKey,
    model: config.api.model
  });

  const engine = createEngine({
    forecaster,
    systemPrompt: bundle.system_prompt
  });

  const forecastOptions = {
    temperature: options.temperature ?? config.forecast.temperature,
    seed: options.seed ?? config.forecast.seed ?? undefined,
    maxEvents: options.maxEvents ?? config.forecast.max_events
  };

  console.error(`Calling ${config.api.model} with temperature=${forecastOptions.temperature}...`);
  const newEvents = await engine.forecast(history, forecastOptions);
  console.error(`Generated ${newEvents.length} events`);

  if (options.output) {
    await writeEventLog(options.output, newEvents);
    console.error(`Wrote events to ${options.output}`);
  } else {
    // Output to stdout as JSONL
    for (const event of newEvents) {
      console.log(JSON.stringify(event));
    }
  }
}
