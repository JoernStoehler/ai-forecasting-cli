/**
 * Config YAML I/O
 *
 * Read and write config files (API keys, model settings, forecast options)
 */

// TODO: Define Config type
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
  throw new Error('Not implemented');
}

export async function writeConfig(filePath: string, config: Config): Promise<void> {
  throw new Error('Not implemented');
}
