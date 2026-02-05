import { useState } from "react";
import { Tag, GitBranch, X, Copy, Check, Calendar, Download } from "lucide-react";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";

interface VersionHistoryProps {
    versions: string[];
    latestVersion: string;
    packageName: string;
}

interface VersionDetails {
    version: string;
    isLatest: boolean;
}

export function VersionHistory({
    versions,
    latestVersion,
    packageName,
}: VersionHistoryProps) {
    const [selectedVersion, setSelectedVersion] =
        useState<VersionDetails | null>(null);
    const { copied: copiedNpm, copy: copyNpm } = useCopyToClipboard();
    const { copied: copiedCdn, copy: copyCdn } = useCopyToClipboard();

    if (!versions.length) return null;

    const handleVersionClick = (version: string) => {
        setSelectedVersion({
            version,
            isLatest: version === latestVersion,
        });
    };

    const closeModal = () => {
        setSelectedVersion(null);
    };

    const npmCommand = selectedVersion
        ? `npm install ${packageName}@${selectedVersion.version}`
        : "";
    const cdnUrl = selectedVersion
        ? `https://cdn.jsdelivr.net/npm/${packageName}@${selectedVersion.version}`
        : "";

    return (
        <>
            <div className='bg-card-bg backdrop-blur-sm border border-card-border rounded-2xl p-6 shadow-lg'>
                <div className='flex items-center justify-between mb-5'>
                    <div className='flex items-center gap-2'>
                        <div className='p-2 bg-gradient-end/10 rounded-lg'>
                            <GitBranch className='h-5 w-5 text-gradient-end' />
                        </div>
                        <h3 className='text-lg font-semibold text-text-primary'>
                            Recent Versions
                        </h3>
                    </div>
                    <span className='text-xs text-text-muted bg-bg-tertiary px-3 py-1 rounded-full'>
                        Last {versions.length}
                    </span>
                </div>

                <div className='space-y-2 max-h-64 overflow-y-auto custom-scrollbar'>
                    {versions.map((version) => {
                        const isLatest = version === latestVersion;

                        return (
                            <button
                                key={version}
                                onClick={() => handleVersionClick(version)}
                                className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 text-left
                                    ${
                                        isLatest
                                            ? "bg-accent/10 border border-accent/30"
                                            : "bg-bg-tertiary/50 hover:bg-bg-tertiary border border-transparent hover:border-border-light"
                                    }`}
                            >
                                <div className='flex items-center gap-3'>
                                    <Tag
                                        className={`h-4 w-4 ${
                                            isLatest
                                                ? "text-accent"
                                                : "text-text-muted"
                                        }`}
                                    />
                                    <span
                                        className={`font-mono text-sm ${
                                            isLatest
                                                ? "text-accent font-semibold"
                                                : "text-text-secondary"
                                        }`}
                                    >
                                        {version}
                                    </span>
                                </div>

                                {isLatest && (
                                    <span className='px-3 py-1 bg-accent text-white text-xs font-semibold rounded-full shadow-sm'>
                                        Latest
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Version Details Modal */}
            {selectedVersion && (
                <div
                    className='fixed inset-0 bg-bg-primary/80 backdrop-blur-sm z-50 flex items-center justify-center p-4'
                    onClick={closeModal}
                >
                    <div
                        className='bg-card-bg border border-card-border rounded-2xl p-6 max-w-md w-full shadow-2xl'
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className='flex items-center justify-between mb-6'>
                            <div className='flex items-center gap-3'>
                                <div className='p-2 bg-accent/10 rounded-lg'>
                                    <Tag className='h-5 w-5 text-accent' />
                                </div>
                                <div>
                                    <h3 className='text-xl font-bold text-text-primary'>
                                        {selectedVersion.version}
                                    </h3>
                                    {selectedVersion.isLatest && (
                                        <span className='text-xs text-accent font-medium'>
                                            Latest Version
                                        </span>
                                    )}
                                </div>
                            </div>
                            <button
                                onClick={closeModal}
                                className='p-2 text-text-muted hover:text-text-primary hover:bg-bg-tertiary rounded-lg transition-colors'
                            >
                                <X className='h-5 w-5' />
                            </button>
                        </div>

                        {/* Install Command */}
                        <div className='mb-4'>
                            <label className='text-sm text-text-muted font-medium mb-2 flex items-center gap-2'>
                                <Download className='h-4 w-4' />
                                Install Command
                            </label>
                            <div className='relative'>
                                <code className='block p-3 bg-bg-secondary rounded-xl text-text-secondary font-mono text-sm pr-12'>
                                    {npmCommand}
                                </code>
                                <button
                                    onClick={() => copyNpm(npmCommand)}
                                    className='absolute right-2 top-1/2 -translate-y-1/2 p-2 text-text-muted hover:text-text-primary hover:bg-bg-tertiary rounded-lg transition-colors'
                                >
                                    {copiedNpm ? (
                                        <Check className='h-4 w-4 text-success' />
                                    ) : (
                                        <Copy className='h-4 w-4' />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* CDN URL */}
                        <div className='mb-4'>
                            <label className='text-sm text-text-muted font-medium mb-2 flex items-center gap-2'>
                                <Calendar className='h-4 w-4' />
                                CDN URL
                            </label>
                            <div className='relative'>
                                <code className='block p-3 bg-bg-secondary rounded-xl text-text-secondary font-mono text-sm pr-12 break-all'>
                                    {cdnUrl}
                                </code>
                                <button
                                    onClick={() => copyCdn(cdnUrl)}
                                    className='absolute right-2 top-1/2 -translate-y-1/2 p-2 text-text-muted hover:text-text-primary hover:bg-bg-tertiary rounded-lg transition-colors'
                                >
                                    {copiedCdn ? (
                                        <Check className='h-4 w-4 text-success' />
                                    ) : (
                                        <Copy className='h-4 w-4' />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className='flex gap-2 mt-6'>
                            <a
                                href={`https://www.npmjs.com/package/${packageName}/v/${selectedVersion.version}`}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='flex-1 px-4 py-2.5 bg-accent hover:bg-accent-hover text-white rounded-xl font-medium text-center transition-colors'
                            >
                                View on npm
                            </a>
                            <a
                                href={cdnUrl}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='flex-1 px-4 py-2.5 bg-bg-tertiary hover:bg-border-light text-text-primary rounded-xl font-medium text-center transition-colors'
                            >
                                Open CDN
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
