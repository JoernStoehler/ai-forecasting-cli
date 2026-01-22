/**
 * Bundle JSON I/O
 *
 * Read and write bundle files (system prompt + materials)
 */

// TODO: Define Bundle type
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
  throw new Error('Not implemented');
}

export async function writeBundle(filePath: string, bundle: Bundle): Promise<void> {
  throw new Error('Not implemented');
}
