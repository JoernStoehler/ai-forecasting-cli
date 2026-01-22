#!/usr/bin/env node

/**
 * AI Forecasting CLI - Command-line interface for scenario simulation
 *
 * Commands:
 * - prepare-prompt: Transform event log to LLM prompt
 * - llm: Call LLM to generate new events
 * - apply: Validate and append events to event log
 * - validate: Validate eventlog/bundle/config files
 */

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
  .option('--format <json|text>', 'Output format (json or text)', 'text')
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
  .option('--type <type>', 'File type (eventlog|bundle|config, auto-detected from extension)')
  .option('--strict', 'Enable strict validation (check chronology for eventlog)')
  .option('--fix', 'Auto-fix issues (dedup/sort for eventlog)')
  .option('--output <path>', 'Output file (for --fix)')
  .action(validateCommand);

program.parse();
