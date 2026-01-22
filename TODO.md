# Implementation TODO

This document tracks the implementation status and provides guidance for testing and polish.

## Status

✅ **Complete:**
- Directory structure and monorepo setup
- Engine code copied from webapp (packages/cli/src/engine/)
- Documentation (CLAUDE.md, PROJECT.md, specs in docs/)
- Example scenario (packages/cli/examples/basic/)
- Devcontainer and scripts
- **I/O adapters (JSONL, JSON, YAML) - IMPLEMENTED**
- **CLI commands (4 commands) - IMPLEMENTED**
- **Testing and validation:**
  1. ✅ Dependencies install correctly
  2. ✅ TypeScript typechecking passes (with engine tests excluded)
  3. ✅ Manual testing of all commands (validate, prepare-prompt, apply)
  4. ✅ Integration tests written and passing

## All MVP tasks complete!

The CLI is fully functional and tested. Ready for use.

## 1. Implement I/O Adapters

### packages/cli/src/io/eventlog.ts

```typescript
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
```

### packages/cli/src/io/bundle.ts

```typescript
import fs from 'fs/promises';

export interface Bundle {
  version: string;
  created_at: string;
  system_prompt: string;
  materials: Array<{
    id: string;
    title: string;
    body: string;
  }>;
}

export async function readBundle(filePath: string): Promise<Bundle> {
  const content = await fs.readFile(filePath, 'utf-8');
  const bundle = JSON.parse(content);

  // Basic validation
  if (!bundle.version || !bundle.system_prompt || !Array.isArray(bundle.materials)) {
    throw new Error('Invalid bundle format');
  }

  return bundle;
}

export async function writeBundle(filePath: string, bundle: Bundle): Promise<void> {
  await fs.writeFile(filePath, JSON.stringify(bundle, null, 2), 'utf-8');
}
```

### packages/cli/src/io/config.ts

```typescript
import fs from 'fs/promises';
import YAML from 'yaml';

export interface Config {
  api: {
    key_env: string;
    model: string;
  };
  forecast: {
    temperature: number;
    seed: number | null;
    max_events: number;
  };
  materials: {
    bundle: string;
  };
}

export async function readConfig(filePath: string): Promise<Config> {
  const content = await fs.readFile(filePath, 'utf-8');
  const config = YAML.parse(content);

  // Basic validation
  if (!config.api || !config.forecast || !config.materials) {
    throw new Error('Invalid config format');
  }

  return config as Config;
}

export async function writeConfig(filePath: string, config: Config): Promise<void> {
  const yaml = YAML.stringify(config);
  await fs.writeFile(filePath, yaml, 'utf-8');
}
```

## 2. Implement CLI Commands

### packages/cli/src/commands/prepare-prompt.ts

```typescript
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
    output = prompt.request.contents[0].parts[0].text;
  } else {
    output = JSON.stringify(prompt, null, 2);
  }

  if (options.output) {
    await fs.writeFile(options.output, output, 'utf-8');
  } else {
    console.log(output);
  }
}
```

### packages/cli/src/commands/llm.ts

```typescript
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
    throw new Error(`${config.api.key_env} not set`);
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

  const newEvents = await engine.forecast(history, forecastOptions);

  if (options.output) {
    await writeEventLog(options.output, newEvents);
  } else {
    // Output to stdout as JSONL
    for (const event of newEvents) {
      console.log(JSON.stringify(event));
    }
  }
}
```

### packages/cli/src/commands/apply.ts

```typescript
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

  // Validate and normalize
  const validatedAdditions = coerceEngineEvents(additions, commandsPath);

  // Check chronology
  assertChronology(history, validatedAdditions);

  // Merge
  const merged = sortAndDedupEvents([...history, ...validatedAdditions]);

  const outputPath = options.inPlace ? eventlogPath : options.output;

  if (outputPath) {
    await writeEventLog(outputPath, merged);
  } else {
    // Output to stdout as JSONL
    for (const event of merged) {
      console.log(JSON.stringify(event));
    }
  }
}
```

### packages/cli/src/commands/validate.ts

```typescript
import { EngineEventSchema } from '../engine/schemas.js';
import { assertChronology, sortAndDedupEvents } from '../engine/index.js';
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
      }

      if (options.fix) {
        const fixed = sortAndDedupEvents(events);
        await writeEventLog(options.output || filePath, fixed);
        console.error(`Fixed and wrote ${fixed.length} events`);
      }

      console.log(`Valid event log: ${events.length} events`);
    } else if (type === 'bundle') {
      const bundle = await readBundle(filePath);
      console.log(`Valid bundle: ${bundle.materials.length} materials`);
    } else if (type === 'config') {
      const config = await readConfig(filePath);
      console.log(`Valid config: ${config.api.model}`);
    }

    process.exit(0);
  } catch (error) {
    console.error('Validation error:', error.message);
    process.exit(1);
  }
}

function detectType(filePath: string): 'eventlog' | 'bundle' | 'config' {
  if (filePath.endsWith('.jsonl')) return 'eventlog';
  if (filePath.endsWith('.json')) return 'bundle';
  if (filePath.endsWith('.yaml') || filePath.endsWith('.yml')) return 'config';
  throw new Error('Could not detect file type');
}
```

### packages/cli/src/index.ts

```typescript
#!/usr/bin/env node

import { Command } from 'commander';
import { preparePromptCommand } from './commands/prepare-prompt.js';
import { llmCommand } from './commands/llm.js';
import { applyCommand } from './commands/apply.js';
import { validateCommand } from './commands/validate.js';

const program = new Command();

program
  .name('ai-forecast')
  .description('CLI for AI forecasting game engine')
  .version('0.1.0');

program
  .command('prepare-prompt <eventlog>')
  .description('Transform event log to LLM prompt')
  .option('--bundle <path>', 'Bundle file', './bundle.json')
  .option('--model <name>', 'Model name', 'gemini-2.5-flash')
  .option('--output <path>', 'Output file')
  .option('--format <json|text>', 'Output format', 'text')
  .action(preparePromptCommand);

program
  .command('llm <eventlog>')
  .description('Call LLM to generate new events')
  .option('--config <path>', 'Config file', './config.yaml')
  .option('--bundle <path>', 'Bundle file (overrides config)')
  .option('--temperature <float>', 'Temperature', parseFloat)
  .option('--seed <int>', 'Seed', parseInt)
  .option('--max-events <int>', 'Max events', parseInt)
  .option('--output <path>', 'Output file')
  .action(llmCommand);

program
  .command('apply <eventlog> <commands>')
  .description('Validate and append events to event log')
  .option('--output <path>', 'Output file')
  .option('--in-place, -i', 'Update eventlog in place')
  .action(applyCommand);

program
  .command('validate <file>')
  .description('Validate eventlog/bundle/config files')
  .option('--type <type>', 'File type (auto-detected)')
  .option('--strict', 'Enable strict validation')
  .option('--fix', 'Auto-fix issues')
  .option('--output <path>', 'Output file (for --fix)')
  .action(validateCommand);

program.parse();
```

## 3. Create Integration Tests

Create `packages/cli/tests/integration.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';
import { execSync } from 'child_process';
import fs from 'fs/promises';

describe('ai-forecast commands', () => {
  it('validate accepts valid event log', () => {
    const result = execSync(
      'npm run dev -- validate examples/basic/eventlog.jsonl',
      { encoding: 'utf-8', cwd: '/workspaces/ai-forecasting-cli/packages/cli' }
    );
    expect(result).toContain('Valid');
  });

  it('prepare-prompt generates prompt text', async () => {
    const result = execSync(
      'npm run dev -- prepare-prompt examples/basic/eventlog.jsonl --bundle examples/basic/bundle.json --format text',
      { encoding: 'utf-8', cwd: '/workspaces/ai-forecasting-cli/packages/cli' }
    );
    expect(result).toContain('TIMELINE');
    expect(result).toContain('news-published');
  });

  // Add more tests as needed
});
```

## Quick Start for New Agent

1. **Clone and setup:**
   ```bash
   git clone https://github.com/joern-stoehler/ai-forecasting-cli.git
   cd ai-forecasting-cli
   # Open in devcontainer - it will run scripts/devcontainer-post-create.sh automatically
   ```

2. **Verify engine works:**
   ```bash
   cd packages/cli
   npm run typecheck  # Should have some errors in commands (not implemented)
   ```

3. **Implement in order:**
   - I/O adapters first (eventlog, bundle, config)
   - Then commands one by one (prepare-prompt, llm, apply, validate)
   - Test each command manually as you go
   - Add integration tests last

4. **Test manually:**
   ```bash
   cd packages/cli/examples/basic
   ../../../node_modules/.bin/tsx ../../src/index.ts validate eventlog.jsonl
   ../../../node_modules/.bin/tsx ../../src/index.ts prepare-prompt eventlog.jsonl --format text
   ```

5. **Once working:**
   ```bash
   npm run check  # Should pass
   npm run build  # Should produce dist/
   ```

## Reference

- Engine API: See `packages/cli/src/engine/index.ts`
- Event types: See `packages/cli/src/engine/schemas.ts`
- Specs: See `docs/spec-scenario-logic.md` and `docs/spec-genai.md`
- Example: See `packages/cli/examples/basic/`
