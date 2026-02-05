import { useState, useCallback } from 'react';
import type { PackageInfo } from '@/types';

export interface ExportData extends PackageInfo {
  exportedAt: string;
  npmUrl: string;
  cdnUrl: string;
}

interface UseExportPackageReturn {
  exportToJSON: (packageInfo: PackageInfo) => void;
  copyShareableLink: (packageName: string) => Promise<boolean>;
  copied: boolean;
}

export function useExportPackage(): UseExportPackageReturn {
  const [copied, setCopied] = useState(false);

  const exportToJSON = useCallback((packageInfo: PackageInfo) => {
    const exportData: ExportData = {
      ...packageInfo,
      exportedAt: new Date().toISOString(),
      npmUrl: `https://www.npmjs.com/package/${packageInfo.name}`,
      cdnUrl: `https://cdn.jsdelivr.net/npm/${packageInfo.name}@${packageInfo.latestVersion}`,
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${packageInfo.name.replace(/\//g, '-')}-package-info.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, []);

  const copyShareableLink = useCallback(async (packageName: string): Promise<boolean> => {
    try {
      // Create a shareable URL with the package name as a query parameter
      const url = new URL(window.location.href);
      url.searchParams.set('package', packageName);
      const shareableUrl = url.toString();

      await navigator.clipboard.writeText(shareableUrl);
      setCopied(true);
      
      // Reset copied state after 2 seconds
      setTimeout(() => setCopied(false), 2000);
      
      return true;
    } catch (error) {
      console.error('Failed to copy link:', error);
      return false;
    }
  }, []);

  return {
    exportToJSON,
    copyShareableLink,
    copied,
  };
}
