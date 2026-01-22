/**
 * Main engine API - orchestrates forecasting and event management
 * Simplified exports for CLI usage
 */

// Re-export commonly used functions from events.ts
export {
  coerceEngineEvents,
  coerceScenarioEvents,
  sortAndDedupEvents,
  nextDateAfter,
  assertChronology,
  applyNewsPatches,
} from './events.js';

// Re-export normalize functions
export { normalizePublishNews, normalizePublishHiddenNews, normalizePatchNews } from './normalize.js';

// Re-export utility functions
export { stripHtmlComments, stripCommentsFromMaterials } from './utils.js';

// Re-export types
export type {
  ScenarioEvent,
  EngineEvent,
  Command,
  PublishNewsCommand,
  PublishHiddenNewsCommand,
  PatchNewsCommand,
  GameOverCommand,
  RollDiceCommand,
  NewsPublishedEvent,
  HiddenNewsPublishedEvent,
  NewsPatchedEvent,
  NewsOpenedEvent,
  NewsClosedEvent,
  ScenarioHeadCompletedEvent,
  GameOverEvent,
  TurnStartedEvent,
  TurnFinishedEvent,
  DiceRolledEvent,
  Forecaster,
  ForecasterContext,
  ForecasterOptions,
  EngineApi,
  EngineConfig,
  AggregatedState,
  PreparedPrompt,
} from './types.js';

// Re-export schemas for validation
export {
  PublishNewsCommandSchema,
  PublishHiddenNewsCommandSchema,
  PatchNewsCommandSchema,
  GameOverCommandSchema,
  RollDiceCommandSchema,
  CommandSchema,
  CommandArraySchema,
  NewsPublishedEventSchema,
  HiddenNewsPublishedEventSchema,
  NewsPatchedEventSchema,
  NewsOpenedEventSchema,
  NewsClosedEventSchema,
  ScenarioHeadCompletedEventSchema,
  GameOverEventSchema,
  TurnStartedEventSchema,
  TurnFinishedEventSchema,
  DiceRolledEventSchema,
  EngineEventSchema,
  ScenarioEventSchema,
  ScenarioEventArraySchema,
  PreparedPromptSchema,
} from './validation.js';

// Re-export forecasters
export { createNodeForecaster } from './forecasters/gemini.js';
export { createMockForecaster } from './forecasters/mock.js';

// Import types and functions for engine implementation
import type { EngineConfig, EngineApi, EngineEvent, AggregatedState, PreparedPrompt } from './types.js';
import { coerceEngineEvents, sortAndDedupEvents, nextDateAfter, assertChronology } from './events.js';
import type { GenerateContentConfig, Content } from '@google/genai';
import { projectPrompt } from './prompt.js';
import { stripCommentsFromMaterials } from './utils.js';

/**
 * Minimal orchestrator: given a forecaster, provide helper methods to run forecasts
 * and merge results. This intentionally stays thin for the "hello world" milestone.
 */
export function createEngine(config: EngineConfig): EngineApi {
  const systemPrompt = config.systemPrompt;
  const forecaster = config.forecaster;

  return {
    async forecast(history, options) {
      const forecastEvents = await forecaster.forecast({ history, systemPrompt: systemPrompt ?? '' }, options);
      const validated = coerceEngineEvents(forecastEvents, forecaster.name);
      assertChronology(history, validated);
      return validated;
    },
    merge(history, additions) {
      return sortAndDedupEvents([...history, ...additions]);
    },
    nextDate(history) {
      return nextDateAfter(history);
    },
    coerce: coerceEngineEvents,
  } satisfies EngineApi;
}

/**
 * Aggregates history into a derived state cache.
 * State is intentionally re-derivable; we will add richer derived fields later
 * (indexes, hashes) once the prompt/state contract is confirmed.
 */
export function aggregate(history: EngineEvent[]): AggregatedState {
  const events = sortAndDedupEvents(history);
  const dateCandidates = events
    .map(evt =>
      'date' in evt
        ? (evt as { date: string }).date
        : evt.type === 'turn-started'
          ? evt.from
          : evt.type === 'turn-finished'
            ? evt.until
            : null
    )
    .filter((d): d is string => !!d)
    .sort();
  const latestDate = dateCandidates.length ? dateCandidates[dateCandidates.length - 1] : null;
  return { events, latestDate, eventCount: events.length };
}

/**
 * Builds a self-contained prompt object ready for generateContent.
 * Materials are inlined into systemInstruction. contents is a structured Content[]
 * with projected timeline/dynamic blocks so the saved prompt is generateContent/Stream-ready.
 * HTML comments are stripped from materials before including them in the prompt.
 */
export function preparePrompt(options: {
  model: string;
  systemPrompt: string;
  history: EngineEvent[];
  materials: { id: string; title: string; body: string }[];
}): PreparedPrompt {
  const { model, systemPrompt, history, materials } = options;
  const projection = projectPrompt({ history });

  // Strip HTML comments from materials before inlining
  const cleanedMaterials = stripCommentsFromMaterials(materials);

  const config: GenerateContentConfig = {
    systemInstruction: [systemPrompt, ...cleanedMaterials.map(m => `\n[MATERIAL:${m.id}]\n${m.body}`)].join('\n'),
    responseMimeType: 'application/json',
  };
  const contents: Content[] = [
    {
      role: 'user',
      parts: [{ text: projection }],
    },
  ];
  const request = {
    model,
    contents,
    config,
  };
  return {
    model,
    request,
    materialsUsed: materials.map(m => m.id),
  };
}
