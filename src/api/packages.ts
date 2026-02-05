import type { JsDelivrPackageData, NpmPackageData, PackageInfo, PackageError } from '@/types';

const JSDELIVR_API_BASE = 'https://data.jsdelivr.com/v1/package/npm';
const NPM_REGISTRY_API_BASE = 'https://registry.npmjs.org';

export async function fetchPackageFromJsDelivr(
  packageName: string,
  signal?: AbortSignal
): Promise<JsDelivrPackageData> {
  const encodedName = encodeURIComponent(packageName);
  const response = await fetch(`${JSDELIVR_API_BASE}/${encodedName}`, { signal });

  if (!response.ok) {
    if (response.status === 404) {
      throw { type: 'NOT_FOUND', message: `Package "${packageName}" not found` } as PackageError;
    }
    throw { type: 'API_ERROR', message: `jsDelivr API error: ${response.statusText}` } as PackageError;
  }

  return response.json();
}

export async function fetchPackageFromNpm(
  packageName: string,
  signal?: AbortSignal
): Promise<NpmPackageData> {
  const encodedName = encodeURIComponent(packageName);
  const response = await fetch(`${NPM_REGISTRY_API_BASE}/${encodedName}`, { signal });

  if (!response.ok) {
    if (response.status === 404) {
      throw { type: 'NOT_FOUND', message: `Package "${packageName}" not found` } as PackageError;
    }
    throw { type: 'API_ERROR', message: `npm Registry API error: ${response.statusText}` } as PackageError;
  }

  return response.json();
}

export async function fetchPackageInfo(
  packageName: string,
  signal?: AbortSignal
): Promise<PackageInfo> {
  try {
    // Try jsDelivr first for version info
    const jsDelivrData = await fetchPackageFromJsDelivr(packageName, signal);
    
    // Try npm registry for metadata
    let npmData: NpmPackageData | null = null;
    try {
      npmData = await fetchPackageFromNpm(packageName, signal);
    } catch (error) {
      // If npm fails, we'll still have jsDelivr data
      console.warn('Failed to fetch npm registry data:', error);
    }

    // Extract repository URL and clean it
    let repositoryUrl: string | undefined;
    if (npmData?.repository?.url) {
      repositoryUrl = npmData.repository.url
        .replace(/^git\+/, '')
        .replace(/\.git$/, '');
    }

    return {
      name: packageName,
      description: npmData?.description,
      latestVersion: jsDelivrData.tags.latest,
      versions: jsDelivrData.versions.slice(0, 10), // Last 10 versions
      lastPublished: npmData?.time?.modified,
      repository: repositoryUrl,
      homepage: npmData?.homepage,
      license: typeof npmData?.license === 'string' ? npmData.license : npmData?.license?.type,
      author: typeof npmData?.author === 'string' ? npmData.author : npmData?.author?.name,
    };
  } catch (error) {
    if ((error as PackageError).type) {
      throw error;
    }
    
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw { type: 'NETWORK_ERROR', message: 'Network error. Please check your connection.' } as PackageError;
    }
    
    throw { type: 'UNKNOWN_ERROR', message: 'An unexpected error occurred' } as PackageError;
  }
}

export function isValidPackageName(name: string): boolean {
  // Valid npm package name regex
  const scopedPackagePattern = /^@[a-z0-9-~][a-z0-9-._~]*\/[a-z0-9-~][a-z0-9-._~]*$/;
  const unscopedPackagePattern = /^[a-z0-9-~][a-z0-9-._~]*$/;
  
  return scopedPackagePattern.test(name) || unscopedPackagePattern.test(name);
}
