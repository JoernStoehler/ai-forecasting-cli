import { describe, it, expect } from 'vitest';
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const CLI_PATH = path.join(__dirname, '../src/index.ts');
const EXAMPLES_DIR = path.join(__dirname, '../examples/basic');

function runCLI(args: string): string {
  return execSync(`npx tsx ${CLI_PATH} ${args}`, {
    encoding: 'utf-8',
    cwd: path.join(__dirname, '..'),
  });
}

describe('ai-forecast CLI', () => {
  describe('validate command', () => {
    it('validates event log successfully', () => {
      const result = runCLI(`validate ${EXAMPLES_DIR}/eventlog.jsonl`);
      expect(result).toContain('✓ Valid event log');
      expect(result).toContain('2 events');
    });

    it('validates bundle successfully', () => {
      const result = runCLI(`validate ${EXAMPLES_DIR}/bundle.json`);
      expect(result).toContain('✓ Valid bundle');
      expect(result).toContain('1 materials');
    });

    it('validates config successfully', () => {
      const result = runCLI(`validate ${EXAMPLES_DIR}/config.yaml`);
      expect(result).toContain('✓ Valid config');
      expect(result).toContain('gemini-2.5-flash');
    });
  });

  describe('prepare-prompt command', () => {
    it('generates prompt in text format', () => {
      const result = runCLI(
        `prepare-prompt ${EXAMPLES_DIR}/eventlog.jsonl --bundle ${EXAMPLES_DIR}/bundle.json --format text`
      );
      expect(result).toContain('# TIMELINE (JSONL)');
      expect(result).toContain('Scenario: US Government');
      expect(result).toContain('scenario-head-completed');
      expect(result).toContain('# CURRENT STATE');
    });

    it('generates prompt in JSON format', () => {
      const result = runCLI(
        `prepare-prompt ${EXAMPLES_DIR}/eventlog.jsonl --bundle ${EXAMPLES_DIR}/bundle.json --format json`
      );
      const parsed = JSON.parse(result);
      expect(parsed).toHaveProperty('request');
      expect(parsed.request).toHaveProperty('contents');
    });
  });

  describe('apply command', () => {
    it('merges events from file', () => {
      // Create a temporary event file
      const tmpFile = path.join(__dirname, '../.tmp-test-event.jsonl');
      const testEvent = {
        type: 'news-published',
        date: '2025-01-15',
        icon: 'Cpu',
        title: 'Test News',
        description: 'A test news item.',
      };
      fs.writeFileSync(tmpFile, JSON.stringify(testEvent) + '\n');

      try {
        const result = runCLI(`apply ${EXAMPLES_DIR}/eventlog.jsonl ${tmpFile}`);
        expect(result).toContain('news-2025-01-01-scenario');
        expect(result).toContain('scenario-head-completed');
        expect(result).toContain('news-2025-01-15-test-news');
        // Check that we got 3 events (original 2 + 1 new)
        const events = result.trim().split('\n').filter(line => line.trim() && line.startsWith('{'));
        expect(events).toHaveLength(3);
      } finally {
        // Clean up
        if (fs.existsSync(tmpFile)) {
          fs.unlinkSync(tmpFile);
        }
      }
    });

    it('reads events from stdin', () => {
      const testEvent = {
        type: 'news-published',
        date: '2025-01-20',
        icon: 'Globe',
        title: 'Stdin Test',
        description: 'Testing stdin input.',
      };
      const result = execSync(
        `echo '${JSON.stringify(testEvent)}' | npx tsx ${CLI_PATH} apply ${EXAMPLES_DIR}/eventlog.jsonl -`,
        {
          encoding: 'utf-8',
          cwd: path.join(__dirname, '..'),
          shell: '/bin/bash',
        }
      );
      expect(result).toContain('news-2025-01-20-stdin-test');
      // Check that we got 3 events (original 2 + 1 new)
      const events = result.trim().split('\n').filter(line => line.trim() && line.startsWith('{'));
      expect(events).toHaveLength(3);
    });
  });
});
