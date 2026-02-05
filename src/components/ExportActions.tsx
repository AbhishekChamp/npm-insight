import { Download, Share2, Check, FileJson, Link2 } from "lucide-react";
import type { PackageInfo } from "@/types";
import { useExportPackage } from "@/hooks/useExportPackage";

interface ExportActionsProps {
    packageInfo: PackageInfo;
}

export function ExportActions({ packageInfo }: ExportActionsProps) {
    const { exportToJSON, copyShareableLink, copied } = useExportPackage();

    const handleExportJSON = () => {
        exportToJSON(packageInfo);
    };

    const handleShare = async () => {
        await copyShareableLink(packageInfo.name);
    };

    return (
        <div className='bg-card-bg border border-card-border rounded-2xl p-6'>
            <div className='flex items-center gap-2 mb-4'>
                <Share2 className='h-5 w-5 text-accent' />
                <h3 className='text-lg font-semibold text-text-primary'>
                    Export & Share
                </h3>
            </div>

            <div className='space-y-3'>
                {/* Export JSON */}
                <button
                    onClick={handleExportJSON}
                    className='w-full flex items-center gap-3 p-3 bg-bg-tertiary/50 hover:bg-bg-tertiary rounded-xl transition-colors text-left hover:cursor-pointer'
                >
                    <div className='p-2 bg-accent/10 rounded-lg'>
                        <FileJson className='h-4 w-4 text-accent' />
                    </div>
                    <div className='flex-1'>
                        <p className='font-medium text-text-primary text-sm'>
                            Export as JSON
                        </p>
                        <p className='text-xs text-text-muted'>
                            Download package data
                        </p>
                    </div>
                    <Download className='h-4 w-4 text-text-muted' />
                </button>

                {/* Copy Link */}
                <button
                    onClick={handleShare}
                    className='w-full flex items-center gap-3 p-3 bg-bg-tertiary/50 hover:bg-bg-tertiary rounded-xl transition-colors text-left hover:cursor-pointer'
                >
                    <div className='p-2 bg-success/10 rounded-lg'>
                        <Link2 className='h-4 w-4 text-success' />
                    </div>
                    <div className='flex-1'>
                        <p className='font-medium text-text-primary text-sm'>
                            {copied ? "Link Copied!" : "Copy Shareable Link"}
                        </p>
                        <p className='text-xs text-text-muted'>
                            {copied ? "Ready to paste" : "Share this package"}
                        </p>
                    </div>
                    {copied ? (
                        <Check className='h-4 w-4 text-success' />
                    ) : (
                        <Share2 className='h-4 w-4 text-text-muted' />
                    )}
                </button>
            </div>

            <div className='mt-4 pt-4 border-t border-border'>
                <div className='flex items-center gap-2 text-xs text-text-muted'>
                    <span className='font-medium'>Package URL:</span>
                    <code className='flex-1 bg-bg-tertiary px-2 py-1 rounded truncate'>
                        https://www.npmjs.com/package/{packageInfo.name}
                    </code>
                </div>
            </div>
        </div>
    );
}
