import { describe, it, expect } from 'vitest';
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const CLI_PATH = path.join(__dirname, '../src/index.ts');
const EXAMPLES_DIR = path.join(__dirname, '../examples/basic');
const FIXTURES_DIR = path.join(__dirname, 'fixtures');

function runCLI(args: string): string {
  return execSync(`npx tsx ${CLI_PATH} ${args}`, {
    encoding: 'utf-8',
    cwd: path.join(__dirname, '..'),
  });
}

function runCLIExpectError(args: string): { stdout: string; stderr: string; exitCode: number } {
  try {
    execSync(`npx tsx ${CLI_PATH} ${args}`, {
      encoding: 'utf-8',
      cwd: path.join(__dirname, '..'),
    });
    throw new Error('Expected command to fail but it succeeded');
  } catch (error: any) {
    return {
      stdout: error.stdout || '',
      stderr: error.stderr || '',
      exitCode: error.status || 1,
    };
  }
}

describe('ai-forecast CLI', () => {
  describe('validate command', () => {
    it('validates event log successfully', () => {
      const result = runCLI(`validate ${EXAMPLES_DIR}/eventlog.jsonl`);
      expect(result).toContain('✓ Valid event log');
      expect(result).toContain('2 events');
    });

    it('validates bundle successfully', () => {
      const result = runCLI(`validate ${EXAMPLES_DIR}/bundle.md`);
      expect(result).toContain('✓ Valid bundle');
      expect(result).toContain('1 materials');
    });

    it('validates config successfully', () => {
      const result = runCLI(`validate ${EXAMPLES_DIR}/config.yaml`);
      expect(result).toContain('✓ Valid config');
      expect(result).toContain('gemini-2.5-flash');
    });

    it('validates complex eventlog with all event types', () => {
      const result = runCLI(`validate ${FIXTURES_DIR}/complex/eventlog.jsonl`);
      expect(result).toContain('✓ Valid event log');
      expect(result).toContain('9 events');
    });

    it('detects invalid event with missing fields', () => {
      const error = runCLIExpectError(`validate ${FIXTURES_DIR}/invalid/missing-fields.jsonl`);
      expect(error.exitCode).toBe(1);
      expect(error.stderr).toContain('Invalid event');
    });

    it('detects invalid date format', () => {
      const error = runCLIExpectError(`validate ${FIXTURES_DIR}/invalid/invalid-date.jsonl`);
      expect(error.exitCode).toBe(1);
      expect(error.stderr).toContain('Invalid event');
    });

    it('validates chronology with --strict', () => {
      // Note: sortAndDedupEvents is called during readEventLog, so events are already sorted
      // This test verifies --strict doesn't error on valid (albeit originally out-of-order) events
      const result = runCLI(`validate ${FIXTURES_DIR}/invalid/out-of-order.jsonl --strict 2>&1`);
      expect(result).toContain('Chronology check passed'); // stderr message
      expect(result).toContain('✓ Valid event log'); // stdout message
    });

    it('fixes duplicates and out-of-order events with --fix', () => {
      const result = runCLI(`validate ${FIXTURES_DIR}/invalid/duplicates.jsonl --fix`);
      expect(result).toContain('✓ Valid event log');
      expect(result).toContain('2 events'); // Deduplicated from 2 identical + 1 unique = 2 total
    });

    it('respects explicit --type flag', () => {
      const result = runCLI(`validate ${EXAMPLES_DIR}/eventlog.jsonl --type eventlog`);
      expect(result).toContain('✓ Valid event log');
    });
  });

  describe('prepare-prompt command', () => {
    it('generates prompt in text format', () => {
      const result = runCLI(
        `prepare-prompt ${EXAMPLES_DIR}/eventlog.jsonl --bundle ${EXAMPLES_DIR}/bundle.md --format text`
      );
      expect(result).toContain('# TIMELINE (JSONL)');
      expect(result).toContain('Scenario: US Government');
      expect(result).toContain('scenario-head-completed');
      expect(result).toContain('# CURRENT STATE');
    });

    it('generates prompt in JSON format', () => {
      const result = runCLI(
        `prepare-prompt ${EXAMPLES_DIR}/eventlog.jsonl --bundle ${EXAMPLES_DIR}/bundle.md --format json`
      );
      const parsed = JSON.parse(result);
      expect(parsed).toHaveProperty('request');
      expect(parsed.request).toHaveProperty('contents');
    });

    it('generates prompt with complex eventlog (all event types)', () => {
      const result = runCLI(
        `prepare-prompt ${FIXTURES_DIR}/complex/eventlog.jsonl --bundle ${EXAMPLES_DIR}/bundle.md --format text`
      );
      expect(result).toContain('# TIMELINE (JSONL)');
      expect(result).toContain('turn-started');
      expect(result).toContain('"isHidden":true'); // Hidden news projected with isHidden field
      expect(result).toContain('"roll":73'); // Dice rolled
      expect(result).toContain('news-patched');
      expect(result).toContain('game-over');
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

    it('writes to output file with --output flag', () => {
      // Create temporary files
      const tmpDir = path.join(__dirname, '../.tmp-test-dir');
      if (!fs.existsSync(tmpDir)) {
        fs.mkdirSync(tmpDir);
      }
      const outputFile = path.join(tmpDir, 'output.jsonl');

      // Create new event
      const tmpEvent = path.join(tmpDir, 'new-event.jsonl');
      const testEvent = {
        type: 'news-published',
        date: '2025-02-01',
        icon: 'Satellite',
        title: 'Output Test',
        description: 'Testing output file.',
      };
      fs.writeFileSync(tmpEvent, JSON.stringify(testEvent) + '\n');

      try {
        // Apply with --output flag
        runCLI(`apply ${EXAMPLES_DIR}/eventlog.jsonl ${tmpEvent} --output ${outputFile}`);

        // Read the output file
        const output = fs.readFileSync(outputFile, 'utf-8');
        expect(output).toContain('news-2025-01-01-scenario');
        expect(output).toContain('news-2025-02-01-output-test');

        // Count events
        const events = output.trim().split('\n').filter(line => line.trim());
        expect(events).toHaveLength(3);
      } finally {
        // Clean up
        if (fs.existsSync(tmpDir)) {
          fs.rmSync(tmpDir, { recursive: true, force: true });
        }
      }
    });

    it('rejects invalid event during apply', () => {
      const error = runCLIExpectError(`apply ${EXAMPLES_DIR}/eventlog.jsonl ${FIXTURES_DIR}/invalid/missing-fields.jsonl`);
      expect(error.exitCode).toBe(1);
      expect(error.stderr).toContain('Invalid event');
    });
  });
});
