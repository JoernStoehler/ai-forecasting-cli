# AI Forecasting

A system for transferring expert mental models to AI agents, enabling them to sample plausible future scenarios.

## The Problem

Experts have "cached thoughts" - compressed mental models built from years of exposure to information. Simply asking an LLM to write a scenario produces generic outputs that don't reflect expert intuition about base rates, correlations, and tail risks.

## The Approach

1. **Capture** expert knowledge in natural language (not just conclusions, but reasoning)
2. **Enrich** with source materials that ground those mental models
3. **Structure** for AI agents to sample scenarios via explicit random choices

The output: sampled scenarios that reflect expert probability distributions, not generic LLM priors.

## Current State

**Phase:** Pre-Milestone 1 (setup and planning)

See [PROJECT.md](./PROJECT.md) for the full vision, milestones, and design principles.

See [CLAUDE.md](./CLAUDE.md) for developer guide (for AI agents working on this project).

## Structure

```
ai-forecasting-cli/
├── PROJECT.md      # Vision, milestones, design principles
├── CLAUDE.md       # Developer guide for AI agents
├── knowledge/      # Expert knowledge and sources (to be created)
└── scripts/        # Utility scripts
```

## License

MIT
