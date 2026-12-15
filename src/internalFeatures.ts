import type { ComponentType } from 'react';
import type { AppConfig } from './apps.config';
import type { PageProps } from './pages/registry';
import type { RouteConfig } from './routes.config';

type PagePlacement = { items: string[] } & (
  | { after?: string; defaultPath?: never }
  | { defaultPath: string; after?: never }
);

export type InternalFeature = {
  apps?: Array<AppConfig & { variant: 'standard' | 'console' }>;
  routes?: RouteConfig[];
  components?: Record<string, ComponentType<PageProps>>;
  pages?: Record<string, PagePlacement>;
};

const features = Object.values(
  import.meta.glob<InternalFeature>('./internal/*/feature.ts', { eager: true, import: 'default' }),
);

export const internalApps = features.flatMap((feature) => feature.apps ?? []);
export const internalRoutes = features.flatMap((feature) => feature.routes ?? []);
export const internalComponents: NonNullable<InternalFeature['components']> = Object.assign(
  {}, ...features.map((feature) => feature.components ?? {}),
);
export const internalPages = features.flatMap((feature) => feature.pages ? [feature.pages] : []);
