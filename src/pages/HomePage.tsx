import { useEffect, useState, useCallback } from 'react';
import { SearchInput } from "@/components/SearchInput";
import { PackageCard } from "@/components/PackageCard";
import { VersionHistory } from "@/components/VersionHistory";
import { ErrorDisplay } from "@/components/ErrorDisplay";
import { EmptyState } from "@/components/EmptyState";
import { DownloadChart } from "@/components/DownloadChart";
import { PackageHealth } from "@/components/PackageHealth";
import { SecurityDashboard } from "@/components/SecurityDashboard";
import { SearchHistory } from "@/components/SearchHistory";
import { ExportActions } from "@/components/ExportActions";
import {
    PackageCardSkeleton,
    VersionHistorySkeleton,
} from "@/components/Skeletons";
import { usePackageSearch } from "@/hooks/usePackageSearch";
import { useSearchHistory } from "@/hooks/useSearchHistory";
import type { PackageError } from "@/types";

export function HomePage() {
    const {
        searchTerm,
        handleSearch,
        clearSearch,
        isValid,
        data: packageInfo,
        isLoading,
        isError,
        error,
        refetch,
    } = usePackageSearch();

    const {
        history,
        isLoaded: isHistoryLoaded,
        hasHistory,
        addToHistory,
        removeFromHistory,
        clearHistory,
    } = useSearchHistory();

    const [isHistoryVisible, setIsHistoryVisible] = useState(false);

    const showResults = packageInfo && !isLoading && !isError;
    const showEmpty = !searchTerm && !isLoading;

    // Add to history when package info is loaded
    useEffect(() => {
        if (packageInfo && !isLoading && !isError) {
            addToHistory({
                packageName: packageInfo.name,
                description: packageInfo.description,
                version: packageInfo.latestVersion,
            });
        }
    }, [packageInfo, isLoading, isError, addToHistory]);

    // Check for package query param on mount
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const packageName = params.get('package');
        if (packageName) {
            handleSearch(packageName);
            // Clear the query param without reloading
            window.history.replaceState({}, '', window.location.pathname);
        }
    }, [handleSearch]);

    const isPackageError = (err: unknown): err is PackageError => {
        return (
            err !== null &&
            typeof err === "object" &&
            "type" in err &&
            "message" in err
        );
    };

    const showError = isError && error && isPackageError(error);

    const handleHistorySelect = useCallback((packageName: string) => {
        handleSearch(packageName);
        setIsHistoryVisible(false);
    }, [handleSearch]);

    const handleHistoryIndexSelect = useCallback((index: number) => {
        if (history[index]) {
            handleSearch(history[index].packageName);
            setIsHistoryVisible(false);
        }
    }, [history, handleSearch]);

    const handleInputFocus = () => {
        if (hasHistory && !searchTerm) {
            setIsHistoryVisible(true);
        }
    };

    const handleInputBlur = () => {
        // Delay to allow clicking on history items
        setTimeout(() => {
            setIsHistoryVisible(false);
        }, 200);
    };

    return (
        <div className='min-h-screen flex flex-col'>
            {/* Hero Section */}
            <div className='bg-linear-to-b from-bg-secondary to-bg-primary border-b border-border'>
                <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16'>
                    <div className='text-center mb-8'>
                        <h1 className='text-4xl sm:text-5xl font-bold text-text-primary mb-4'>
                            Search npm Packages
                        </h1>
                        <p className='text-text-tertiary max-w-2xl mx-auto text-lg'>
                            Get instant insights into any npm package: versions,
                            metadata, download trends, security, and health metrics.
                        </p>
                    </div>

                    <SearchInput
                        value={searchTerm}
                        onChange={handleSearch}
                        onClear={clearSearch}
                        isValid={isValid}
                        onFocus={handleInputFocus}
                        onBlur={handleInputBlur}
                        isHistoryVisible={isHistoryVisible}
                        historyCount={history.length}
                        onHistorySelect={handleHistoryIndexSelect}
                    />

                    {/* Search History */}
                    {isHistoryLoaded && (
                        <div className="mt-4 max-w-2xl mx-auto">
                            <SearchHistory
                                history={history}
                                onSelect={handleHistorySelect}
                                onRemove={removeFromHistory}
                                onClear={clearHistory}
                                isVisible={isHistoryVisible && !searchTerm}
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Results Section */}
            <main className='flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full'>
                {isLoading && (
                    <div className='space-y-6'>
                        <PackageCardSkeleton />
                        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                            <div className='lg:col-span-2'>
                                <PackageCardSkeleton />
                            </div>
                            <VersionHistorySkeleton />
                        </div>
                    </div>
                )}

                {showError && <ErrorDisplay error={error} onRetry={refetch} />}

                {showResults && (
                    <div className='space-y-6'>
                        {/* Main Package Info */}
                        <PackageCard packageInfo={packageInfo} />

                        {/* Analytics Grid */}
                        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                            <div className='lg:col-span-2'>
                                <DownloadChart packageName={packageInfo.name} />
                            </div>
                            <PackageHealth
                                packageName={packageInfo.name}
                                lastPublished={packageInfo.lastPublished}
                                versions={packageInfo.versions}
                            />
                        </div>

                        {/* Security, Export & Tools Grid */}
                        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                            <SecurityDashboard
                                packageName={packageInfo.name}
                                currentVersion={packageInfo.latestVersion}
                            />
                            <VersionHistory
                                versions={packageInfo.versions}
                                latestVersion={packageInfo.latestVersion}
                                packageName={packageInfo.name}
                            />
                            <ExportActions packageInfo={packageInfo} />
                        </div>


                    </div>
                )}

                {showEmpty && (
                    <EmptyState
                        hasSearchTerm={!!searchTerm}
                        onPackageClick={handleSearch}
                    />
                )}
            </main>
        </div>
    );
}
