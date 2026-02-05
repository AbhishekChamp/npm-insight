import type { PackageError } from '@/types';

const NPM_DOWNLOADS_API = 'https://api.npmjs.org/downloads/point';

export interface DownloadStats {
  downloads: number;
  start: string;
  end: string;
  package: string;
}

export async function fetchDownloadStats(
  packageName: string,
  period: 'last-week' | 'last-month' | 'last-day' = 'last-month',
  signal?: AbortSignal
): Promise<DownloadStats> {
  const encodedName = encodeURIComponent(packageName);
  const response = await fetch(
    `${NPM_DOWNLOADS_API}/${period}/${encodedName}`,
    { signal }
  );

  if (!response.ok) {
    if (response.status === 404) {
      throw { type: 'NOT_FOUND', message: `Download stats not available for "${packageName}"` } as PackageError;
    }
    throw { type: 'API_ERROR', message: `Failed to fetch download stats: ${response.statusText}` } as PackageError;
  }

  return response.json();
}

export interface DownloadRange {
  package: string;
  downloads: Array<{
    downloads: number;
    day: string;
  }>;
}

export async function fetchDownloadRange(
  packageName: string,
  range: 'last-week' | 'last-month' | 'last-quarter' | 'last-year',
  signal?: AbortSignal
): Promise<DownloadRange> {
  const encodedName = encodeURIComponent(packageName);
  
  // For last-quarter, we need to use date range since npm API doesn't support it directly
  let url: string;
  if (range === 'last-quarter') {
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - 90);
    const formatDate = (d: Date) => d.toISOString().split('T')[0];
    url = `https://api.npmjs.org/downloads/range/${formatDate(start)}:${formatDate(end)}/${encodedName}`;
  } else {
    url = `https://api.npmjs.org/downloads/range/${range}/${encodedName}`;
  }
  
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw { type: 'API_ERROR', message: `Failed to fetch download range: ${response.statusText}` } as PackageError;
  }

  return response.json();
}
