import type { ComponentType } from 'react';

export interface RouteConfig {
  path: string;
  component: string;
  title: string | ((params: Record<string, string>) => string);
  app?: string;
  navPage?: string;
  navLabel?: string;
  navPath?: string;
  navHighlight?: string;
}

export interface AppConfig {
  id: string;
  label: string;
  variant: 'standard' | 'console' | 'builder';
  icon: string;
  pathPrefix: string;
  defaultPath: string;
  pages: string[];
}

export interface ResolvedRoute {
  route: RouteConfig | null;
  params: Record<string, string>;
  app: AppConfig | null;
  notFound: boolean;
}

export interface PageProps {
  params: Record<string, string>;
  navigate: (path: string) => void;
  onExit?: () => void;
}

type PagePlacement = { items: string[] } & (
  | { after?: string; defaultPath?: never }
  | { defaultPath: string; after?: never }
);

export interface InternalFeature {
  routes?: RouteConfig[];
  components?: Record<string, ComponentType<PageProps>>;
  apps?: Array<AppConfig & { variant: 'standard' | 'console' }>;
  pages?: Record<string, PagePlacement>;
}

export interface NavPage {
  navPage: string;
  navLabel: string;
  href: string;
}

export interface NavApp {
  id: string;
  label: string;
  isCurrent: boolean;
  href: string;
}
