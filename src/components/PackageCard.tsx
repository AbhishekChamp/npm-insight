import { useState } from 'react';
import {
    Package,
    ExternalLink,
    Home,
    Calendar,
    User,
    Check,
    Copy,
    Cloud,
} from "lucide-react";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import type { PackageInfo } from "@/types";

type InstallOption = 'cdn' | 'npm' | 'yarn' | 'pnpm';

interface PackageCardProps {
    packageInfo: PackageInfo;
}

// Package manager icons as SVG components
const NpmIcon = () => (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M0 7.334v8h6.666v1.332H12v-1.332h12v-8H0zm6.666 6.664H5.334v-4H3.999v4H1.335V8.667h5.331v5.331zm4 0v1.336H8.001V8.667h5.335v5.331h-2.67zm12.001 0h-1.33v-4h-1.336v4h-1.335v-4h-1.33v4h-2.671V8.667h8.002v5.331zM10.665 10H12v2.667h-1.335V10z"/>
    </svg>
);

const YarnIcon = () => (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.375 0 0 5.375 0 12s5.375 12 12 12 12-5.375 12-12S18.625 0 12 0zm.692 17.833h-1.385v-2.464l-.99.545-.346-.634 1.336-.739v-1.729c-.696.396-1.545.621-2.438.621-1.528 0-2.37-.858-2.641-2.119l-.03-.133c-.148-.667-.167-1.056-.167-1.452V6.386h1.384v4.015c0 .336.02.775.167 1.442l.03.133c.175.789.68 1.389 1.69 1.389.928 0 1.684-.654 2.005-1.546V6.386h1.385v11.447z"/>
    </svg>
);

const PnpmIcon = () => (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M0 0v6.746h6.746V0H0zm8.627 0v6.746h6.746V0H8.627zm8.627 0v6.746H24V0h-6.746zM0 8.627v6.746h6.746V8.627H0zm8.627 0v6.746h6.746V8.627H8.627zm8.627 0v6.746H24V8.627h-6.746zM0 17.254V24h6.746v-6.746H0zm8.627 0V24h6.746v-6.746H8.627zm8.627 0V24H24v-6.746h-6.746z"/>
    </svg>
);

export function PackageCard({ packageInfo }: PackageCardProps) {
    const { copied, copy } = useCopyToClipboard();
    const [selectedOption, setSelectedOption] = useState<InstallOption>('npm');

    const npmUrl = `https://www.npmjs.com/package/${packageInfo.name}`;
    
    const installCommands: Record<InstallOption, string> = {
        cdn: `https://cdn.jsdelivr.net/npm/${packageInfo.name}@${packageInfo.latestVersion}`,
        npm: `npm install ${packageInfo.name}`,
        yarn: `yarn add ${packageInfo.name}`,
        pnpm: `pnpm add ${packageInfo.name}`,
    };

    const handleCopyVersion = () => {
        copy(packageInfo.latestVersion);
    };

    const handleCopyCommand = () => {
        copy(installCommands[selectedOption]);
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return "Unknown";
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    const installOptions: { key: InstallOption; label: string; icon: React.ReactNode }[] = [
        { key: 'cdn', label: 'CDN', icon: <Cloud className="h-4 w-4" /> },
        { key: 'npm', label: 'npm', icon: <NpmIcon /> },
        { key: 'yarn', label: 'Yarn', icon: <YarnIcon /> },
        { key: 'pnpm', label: 'pnpm', icon: <PnpmIcon /> },
    ];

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

            {/* Install Commands Section */}
            <div className='pt-4 border-t border-border'>
                <p className='text-sm text-text-muted mb-3 font-medium'>
                    Install or Import
                </p>
                
                {/* Install Options Tabs */}
                <div className="flex gap-2 mb-4">
                    {installOptions.map((option) => (
                        <button
                            key={option.key}
                            onClick={() => setSelectedOption(option.key)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all duration-200
                                       ${selectedOption === option.key 
                                         ? 'bg-accent text-white shadow-lg shadow-accent/30' 
                                         : 'bg-bg-tertiary text-text-tertiary hover:text-text-primary hover:bg-border-light'}`}
                        >
                            {option.icon}
                            {option.label}
                        </button>
                    ))}
                </div>

                {/* Command Display */}
                <div className="relative group">
                    <code className={`block p-4 bg-bg-secondary rounded-xl text-text-secondary font-mono text-sm 
                                    border border-border pr-12 transition-all group-hover:border-accent/50 break-all
                                    ${selectedOption === 'cdn' ? 'text-xs' : ''}`}>
                        {installCommands[selectedOption]}
                    </code>
                    
                    <button
                        onClick={handleCopyCommand}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 
                                   text-text-muted hover:text-text-primary 
                                   hover:bg-bg-tertiary rounded-lg transition-all duration-200"
                        aria-label={`Copy ${selectedOption} command`}
                    >
                        {copied ? (
                            <Check className="h-4 w-4 text-success" />
                        ) : (
                            <Copy className="h-4 w-4" />
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
