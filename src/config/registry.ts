import React from 'react';
import { ResumeTemplate } from '@/types/template';

import { modernConfig } from '@/components/templates/ModernTemplate/config';
import { classicConfig } from '@/components/templates/ClassicTemplate/config';
import { creativeConfig } from '@/components/templates/CreativeTemplate/config';
import { minimalConfig } from '@/components/templates/MinimalTemplate/config';

import { ModernTemplate } from '@/components/templates/ModernTemplate';
import { ClassicTemplate } from '@/components/templates/ClassicTemplate';
import { CreativeTemplate } from '@/components/templates/CreativeTemplate';
import { MinimalTemplate } from '@/components/templates/MinimalTemplate';

export interface TemplateRegistryEntry {
  config: ResumeTemplate;
  Component: React.FC<{ data: any; template: ResumeTemplate }>;
}

/**
 * Unified template registry.
 * To add a new template:
 * 1. Create a directory under `components/templates/` with config.ts + index.tsx
 * 2. Add one line here importing config and Component
 * 3. Add entry to TEMPLATE_REGISTRY array
 * No other files need to change.
 */
export const TEMPLATE_REGISTRY: TemplateRegistryEntry[] = [
  { config: modernConfig, Component: ModernTemplate },
  { config: classicConfig, Component: ClassicTemplate },
  { config: creativeConfig, Component: CreativeTemplate },
  { config: minimalConfig, Component: MinimalTemplate },
];

export const DEFAULT_TEMPLATES: ResumeTemplate[] = TEMPLATE_REGISTRY.map((entry) => entry.config);

export function getTemplateComponent(layout: string): React.FC<{ data: any; template: ResumeTemplate }> {
  return TEMPLATE_REGISTRY.find((entry) => entry.config.layout === layout)?.Component ?? ModernTemplate;
}

export function getTemplateById(id: string): ResumeTemplate | undefined {
  return DEFAULT_TEMPLATES.find((t) => t.id === id);
}
