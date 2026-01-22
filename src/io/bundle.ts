/**
 * Bundle Markdown I/O
 *
 * Read and write bundle files (system prompt + materials) in markdown format
 */

import fs from 'fs/promises';
import { z } from 'zod';

// Material schema
const MaterialSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  body: z.string(),
});

// Bundle schema
const BundleSchema = z.object({
  system_prompt: z.string().min(1),
  materials: z.array(MaterialSchema),
});

export type Material = z.infer<typeof MaterialSchema>;
export type Bundle = z.infer<typeof BundleSchema>;

/**
 * Parse markdown bundle format:
 *
 * # System Prompt
 * [prompt text]
 *
 * # Materials
 *
 * ## id: Title
 * [body]
 *
 * ## another-id: Another Title
 * [body]
 */
export async function readBundle(filePath: string): Promise<Bundle> {
  const content = await fs.readFile(filePath, 'utf-8');

  // Check if it's JSON format
  if (filePath.endsWith('.json')) {
    const json = JSON.parse(content);
    // Convert from JSON format to bundle format
    return BundleSchema.parse({
      system_prompt: json.system_prompt || '',
      materials: json.materials || [],
    });
  }

  // Split into lines for processing (markdown format)
  const lines = content.split('\n');

  let systemPrompt = '';
  const materials: Material[] = [];
  let currentSection: 'none' | 'system' | 'materials' = 'none';
  let currentMaterial: { id: string; title: string; body: string } | null = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Check for # System Prompt
    if (line.trim() === '# System Prompt') {
      currentSection = 'system';
      // Save any pending material
      if (currentMaterial) {
        materials.push({
          ...currentMaterial,
          body: currentMaterial.body.trim(),
        });
        currentMaterial = null;
      }
      continue;
    }

    // Check for # Materials
    if (line.trim() === '# Materials') {
      currentSection = 'materials';
      // Save any pending material
      if (currentMaterial) {
        materials.push({
          ...currentMaterial,
          body: currentMaterial.body.trim(),
        });
        currentMaterial = null;
      }
      continue;
    }

    // Check for ## id: Title (material header)
    const materialHeaderMatch = line.match(/^##\s+([^:]+):\s*(.+)$/);
    if (materialHeaderMatch) {
      // Save previous material if any
      if (currentMaterial) {
        materials.push({
          ...currentMaterial,
          body: currentMaterial.body.trim(),
        });
      }
      // Start new material
      currentMaterial = {
        id: materialHeaderMatch[1].trim(),
        title: materialHeaderMatch[2].trim(),
        body: '',
      };
      continue;
    }

    // Accumulate content
    if (currentSection === 'system') {
      systemPrompt += (systemPrompt ? '\n' : '') + line;
    } else if (currentMaterial) {
      currentMaterial.body += (currentMaterial.body ? '\n' : '') + line;
    }
  }

  // Save final material if any
  if (currentMaterial) {
    materials.push({
      ...currentMaterial,
      body: currentMaterial.body.trim(),
    });
  }

  // Validate and return
  const bundle = {
    system_prompt: systemPrompt.trim(),
    materials,
  };

  return BundleSchema.parse(bundle);
}

/**
 * Write bundle in markdown format
 */
export async function writeBundle(filePath: string, bundle: Bundle): Promise<void> {
  // Validate input
  BundleSchema.parse(bundle);

  let content = '# System Prompt\n\n';
  content += bundle.system_prompt + '\n\n';

  if (bundle.materials.length > 0) {
    content += '# Materials\n\n';

    for (const material of bundle.materials) {
      content += `## ${material.id}: ${material.title}\n\n`;
      content += material.body + '\n\n';
    }
  }

  await fs.writeFile(filePath, content, 'utf-8');
}
