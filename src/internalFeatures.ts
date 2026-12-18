import type { InternalFeature } from './contracts';

export type { InternalFeature } from './contracts';

const features = Object.values(
  import.meta.glob<InternalFeature>('./internal/*/feature.ts', { eager: true, import: 'default' }),
);

export const internalApps = features.flatMap((feature) => feature.apps ?? []);
export const internalRoutes = features.flatMap((feature) => feature.routes ?? []);
export const internalComponents: NonNullable<InternalFeature['components']> = Object.assign(
  {}, ...features.map((feature) => feature.components ?? {}),
);
export const internalPages = features.flatMap((feature) => feature.pages ? [feature.pages] : []);
