// jsDelivr API Types
export interface JsDelivrPackageData {
  tags: {
    latest: string;
    [key: string]: string;
  };
  versions: string[];
}

// npm Registry API Types
export interface NpmPackageData {
  name: string;
  description?: string;
  'dist-tags': {
    latest: string;
    [key: string]: string;
  };
  versions: {
    [version: string]: NpmPackageVersion;
  };
  time?: {
    created: string;
    modified: string;
    [version: string]: string;
  };
  repository?: {
    type: string;
    url: string;
  };
  homepage?: string;
  license?: string | {
    type: string;
    url: string;
  };
  author?: string | {
    name: string;
    email?: string;
    url?: string;
  };
}

export interface NpmPackageVersion {
  name: string;
  version: string;
  description?: string;
  main?: string;
  module?: string;
  types?: string;
  repository?: {
    type: string;
    url: string;
  };
  homepage?: string;
  license?: string | {
    type: string;
    url: string;
  };
  dependencies?: {
    [key: string]: string;
  };
  devDependencies?: {
    [key: string]: string;
  };
}

// Combined Package Data for UI
export interface PackageInfo {
  name: string;
  description?: string;
  latestVersion: string;
  versions: string[];
  lastPublished?: string;
  repository?: string;
  homepage?: string;
  license?: string;
  author?: string;
}

// Error Types
export type PackageError = 
  | { type: 'NOT_FOUND'; message: string }
  | { type: 'NETWORK_ERROR'; message: string }
  | { type: 'API_ERROR'; message: string }
  | { type: 'UNKNOWN_ERROR'; message: string };
