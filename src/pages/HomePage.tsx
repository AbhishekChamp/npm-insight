import { SearchInput } from "@/components/SearchInput";
import { PackageCard } from "@/components/PackageCard";
import { InstallCommandGenerator } from "@/components/InstallCommandGenerator";
import { VersionHistory } from "@/components/VersionHistory";
import { ErrorDisplay } from "@/components/ErrorDisplay";
import { EmptyState } from "@/components/EmptyState";
import { DownloadChart } from "@/components/DownloadChart";
import { PackageHealth } from "@/components/PackageHealth";
import { SecurityDashboard } from "@/components/SecurityDashboard";
import {
    PackageCardSkeleton,
    InstallCommandSkeleton,
    VersionHistorySkeleton,
} from "@/components/Skeletons";
import { usePackageSearch } from "@/hooks/usePackageSearch";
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

    const showResults = packageInfo && !isLoading && !isError;
    const showEmpty = !searchTerm && !isLoading;

    const isPackageError = (err: unknown): err is PackageError => {
        return (
            err !== null &&
            typeof err === "object" &&
            "type" in err &&
            "message" in err
        );
    };

    const showError = isError && error && isPackageError(error);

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
                    />
                </div>
            </div>

            {/* Results Section */}
            <main className='flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full'>
                {isLoading && (
                    <div className='space-y-6'>
                        <PackageCardSkeleton />
                        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                            <InstallCommandSkeleton />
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
                            />
                        </div>

                        {/* Security & Tools Grid */}
                        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                            <SecurityDashboard
                                packageName={packageInfo.name}
                                currentVersion={packageInfo.latestVersion}
                            />
                            <InstallCommandGenerator
                                packageName={packageInfo.name}
                            />
                            <VersionHistory
                                versions={packageInfo.versions}
                                latestVersion={packageInfo.latestVersion}
                                packageName={packageInfo.name}
                            />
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
