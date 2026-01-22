/**
 * Utilities for string manipulation, PRNG, and materials processing
 * Consolidated from prng.ts, strings.ts, and materials.ts
 */

// ===== STRING UTILITIES =====

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

/**
 * Generate a unique ID for a news event based on its type, date, and title.
 * Used to ensure consistent IDs across event normalization and UI components.
 */
export function generateNewsId(
  type: 'news' | 'hidden-news',
  date: string,
  title: string
): string {
  return `${type === 'hidden-news' ? 'hidden-' : ''}news-${date}-${slugify(title)}`;
}

/**
 * Increment a date string (YYYY-MM-DD format) by one day.
 * Returns the next day in the same format.
 */
export function incrementDateByOne(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00Z');
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().split('T')[0];
}

/**
 * Extract date portion (YYYY-MM-DD) from an ISO 8601 timestamp string.
 */
export function dateFromISO(isoString: string): string {
  return isoString.split('T')[0];
}

// ===== PRNG UTILITIES =====

/**
 * Pseudo-Random Number Generator (PRNG) for deterministic dice rolls
 * Uses Mulberry32 algorithm for fast, deterministic random number generation.
 */

/**
 * Mulberry32 PRNG algorithm
 * Returns a number between 0 (inclusive) and 1 (exclusive)
 */
function mulberry32(seed: number): () => number {
  return function() {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

/**
 * Hash a string to a 32-bit integer seed
 */
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

/**
 * Generate a deterministic seed from event log context
 *
 * The seed is based on:
 * - Number of events in the log
 * - Current timestamp (for uniqueness)
 * - Optional label (for different roll sequences)
 */
export function generateSeed(eventCount: number, timestamp: string, label?: string): number {
  const seedString = `${eventCount}-${timestamp}-${label || 'default'}`;
  return hashString(seedString);
}

/**
 * Roll a percentile dice (1-100) using a deterministic seed
 */
export function rollPercentile(seed: number): number {
  const rng = mulberry32(seed);
  return Math.floor(rng() * 100) + 1; // 1 to 100 inclusive
}

/**
 * Generate a dice roll from event log context
 * Returns a roll between 1 and 100
 */
export function generateDiceRoll(eventCount: number, timestamp: string, label?: string): number {
  const seed = generateSeed(eventCount, timestamp, label);
  return rollPercentile(seed);
}

// ===== MATERIALS UTILITIES =====

/**
 * Strips HTML comments from text.
 * Used when preparing prompts to remove provenance comments that don't benefit the LLM.
 */
export function stripHtmlComments(text: string): string {
  // Remove HTML comments (<!-- ... -->)
  // Using a non-greedy match to handle multiple comments
  return text.replace(/<!--[\s\S]*?-->/g, '');
}

/**
 * Strips HTML comments from multiple material bodies while preserving other properties.
 */
export function stripCommentsFromMaterials<T extends { body: string }>(materials: T[]): T[] {
  return materials.map(m => ({
    ...m,
    body: stripHtmlComments(m.body),
  }));
}
