import {
    Package,
    ExternalLink,
    Home,
    Calendar,
    User,
} from "lucide-react";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { Check, Copy } from "lucide-react";
import type { PackageInfo } from "@/types";

interface PackageCardProps {
    packageInfo: PackageInfo;
}

export function PackageCard({ packageInfo }: PackageCardProps) {
    const { copied, copy } = useCopyToClipboard();

    const npmUrl = `https://www.npmjs.com/package/${packageInfo.name}`;
    const cdnUrl = `https://cdn.jsdelivr.net/npm/${packageInfo.name}@${packageInfo.latestVersion}`;

    const handleCopyVersion = () => {
        copy(packageInfo.latestVersion);
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return "Unknown";
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    return (
        <div className='bg-card-bg backdrop-blur-sm border border-card-border rounded-2xl p-6 space-y-6 shadow-lg'>
            {/* Header */}
            <div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4'>
                <div className='flex items-start gap-4'>
                    <div className='p-3 bg-linear-to-br from-accent/20 to-gradient-end/20 rounded-xl'>
                        <Package className='h-7 w-7 text-accent' />
                    </div>
                    <div>
                        <h2 className='text-3xl font-bold text-text-primary'>
                            {packageInfo.name}
                        </h2>
                        {packageInfo.author && (
                            <p className='text-text-tertiary flex items-center gap-1.5 mt-1.5'>
                                <User className='h-4 w-4' />
                                {packageInfo.author}
                            </p>
                        )}
                    </div>
                </div>

                {/* Version Badge */}
                <button
                    onClick={handleCopyVersion}
                    className='inline-flex items-center gap-2.5 px-5 py-2.5 bg-linear-to-r from-gradient-start to-gradient-end 
                     rounded-full text-white font-semibold shadow-lg shadow-accent/30
                     hover:shadow-accent/50 hover:scale-105 transition-all duration-300'
                    aria-label={`Copy version ${packageInfo.latestVersion}`}
                >
                    <span className='text-sm opacity-90'>v</span>
                    <span>{packageInfo.latestVersion}</span>
                    {copied ? (
                        <Check className='h-4 w-4' />
                    ) : (
                        <Copy className='h-4 w-4' />
                    )}
                </button>
            </div>

            {/* Description */}
            {packageInfo.description && (
                <p className='text-text-secondary text-lg leading-relaxed'>
                    {packageInfo.description}
                </p>
            )}

            {/* Metadata Grid */}
            <div className='flex flex-wrap gap-3'>
                {packageInfo.license && (
                    <div className='flex items-center gap-2 text-text-tertiary'>
                        <span className='text-sm font-medium bg-bg-tertiary px-3 py-1.5 rounded-lg'>
                            License: {packageInfo.license}
                        </span>
                    </div>
                )}

                {packageInfo.lastPublished && (
                    <div className='flex items-center gap-2 text-text-tertiary'>
                        <Calendar className='h-4 w-4' />
                        <span className='text-sm'>
                            Last published:{" "}
                            {formatDate(packageInfo.lastPublished)}
                        </span>
                    </div>
                )}
            </div>

            {/* Links */}
            <div className='flex flex-wrap gap-3 pt-4 border-t border-border'>
                <a
                    href={npmUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-flex items-center gap-2 px-4 py-2 bg-bg-tertiary hover:bg-border-light 
                     rounded-xl text-text-secondary transition-all duration-200'
                >
                    <Package className='h-4 w-4' />
                    npm
                    <ExternalLink className='h-3 w-3' />
                </a>

                {packageInfo.repository && (
                    <a
                        href={packageInfo.repository}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center gap-2 px-4 py-2 bg-bg-tertiary hover:bg-border-light 
                       rounded-xl text-text-secondary transition-all duration-200'
                    >
                        <svg className='h-4 w-4' viewBox='0 0 24 24' fill='currentColor'>
                            <path d='M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z'/>
                        </svg>
                        GitHub
                        <ExternalLink className='h-3 w-3' />
                    </a>
                )}

                {packageInfo.homepage &&
                    packageInfo.homepage !== packageInfo.repository && (
                        <a
                            href={packageInfo.homepage}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='inline-flex items-center gap-2 px-4 py-2 bg-bg-tertiary hover:bg-border-light 
                       rounded-xl text-text-secondary transition-all duration-200'
                        >
                            <Home className='h-4 w-4' />
                            Homepage
                            <ExternalLink className='h-3 w-3' />
                        </a>
                    )}
            </div>

            {/* CDN URL */}
            <div className='pt-4 border-t border-border'>
                <p className='text-sm text-text-muted mb-2 font-medium'>
                    jsDelivr CDN URL
                </p>
                <div className='relative group'>
                    <code className='block p-4 bg-bg-secondary rounded-xl text-sm text-text-secondary font-mono break-all border border-border'>
                        {cdnUrl}
                    </code>
                </div>
            </div>
        </div>
    );
}
