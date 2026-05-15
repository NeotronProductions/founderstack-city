/**
 * TypeScript mirror of PRD §3.1 (CityManifest schema). Runtime validation
 * loads in a later prompt; this module is the compile-time contract.
 */

export const CITY_MANIFEST_API_VERSION = "founderstack.city/v1" as const;

export type CityManifestApiVersion = typeof CITY_MANIFEST_API_VERSION;

export const CITY_MANIFEST_KIND = "CityManifest" as const;

export type CityManifestKind = typeof CITY_MANIFEST_KIND;

export type CityManifestLabels = Record<string, string>;

export interface CityManifestMetadata {
  name: string;
  version: string;
  labels?: CityManifestLabels;
}

export type CityZoneService =
  | "supabase"
  | "bifrost"
  | "qdrant"
  | "n8n"
  | "scout";

export interface CityZone {
  id: string;
  title: string;
  services: CityZoneService[];
}

export interface CityRoad {
  id: string;
  from: string;
  to: string;
  contract: string;
}

export type DependencyEngineFailurePolicy = "halt" | "continue";

export interface CityDependencyEngine {
  executionOrder: string[];
  onFailure: DependencyEngineFailurePolicy;
}

export interface CityScout {
  entrypoints: string[];
  maxDepth: number;
}

export interface CityManifestSpec {
  roads: CityRoad[];
  zones: CityZone[];
  dependencyEngine: CityDependencyEngine;
  scout: CityScout;
}

export interface CityManifest {
  apiVersion: CityManifestApiVersion;
  kind: CityManifestKind;
  metadata: CityManifestMetadata;
  spec: CityManifestSpec;
}
