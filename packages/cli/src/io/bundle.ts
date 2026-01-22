/**
 * Bundle JSON I/O
 *
 * Read and write bundle files (system prompt + materials)
 */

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
    throw new Error('Invalid bundle format: missing required fields (version, system_prompt, materials)');
  }

  return bundle;
}

export async function writeBundle(filePath: string, bundle: Bundle): Promise<void> {
  await fs.writeFile(filePath, JSON.stringify(bundle, null, 2), 'utf-8');
}
