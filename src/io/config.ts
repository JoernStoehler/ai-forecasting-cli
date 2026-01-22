/**
 * Config YAML I/O
 *
 * Read and write config files (API keys, model settings, forecast options)
 */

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
    throw new Error('Invalid config format: missing required sections (api, forecast, materials)');
  }

  return config as Config;
}

export async function writeConfig(filePath: string, config: Config): Promise<void> {
  const yaml = YAML.stringify(config);
  await fs.writeFile(filePath, yaml, 'utf-8');
}
