import { useEffect, useState } from "react";
import {
    Activity,
    Clock,
    Users,
    Star,
    AlertTriangle,
    CheckCircle,
    Loader2,
    TrendingUp,
    GitCommit,
} from "lucide-react";
import type { PackageError } from "@/types";

interface PackageHealthProps {
    packageName: string;
    lastPublished?: string;
    versions?: string[];
}

interface HealthMetrics {
    maintenance: number;
    popularity: number;
    quality: number;
    overall: number;
    lastUpdate: string;
    weeklyDownloads: number;
    monthlyDownloads: number;
    stars: number;
    versionCount: number;
    updateFrequency: string;
    maintenanceStatus: 'active' | 'stable' | 'lagging' | 'abandoned';
}

export function PackageHealth({
    packageName,
    lastPublished,
    versions,
}: PackageHealthProps) {
    const [metrics, setMetrics] = useState<HealthMetrics | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<PackageError | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        async function loadHealthData() {
            setIsLoading(true);
            setError(null);

            try {
                // Fetch download stats for popularity
                const [monthlyDownloadsResponse, weeklyDownloadsResponse] = await Promise.all([
                    fetch(
                        `https://api.npmjs.org/downloads/point/last-month/${encodeURIComponent(packageName)}`,
                        { signal: controller.signal },
                    ),
                    fetch(
                        `https://api.npmjs.org/downloads/point/last-week/${encodeURIComponent(packageName)}`,
                        { signal: controller.signal },
                    ),
                ]);

                let monthlyDownloads = 0;
                let weeklyDownloads = 0;

                if (monthlyDownloadsResponse.ok) {
                    const data = await monthlyDownloadsResponse.json();
                    monthlyDownloads = data.downloads || 0;
                }

                if (weeklyDownloadsResponse.ok) {
                    const data = await weeklyDownloadsResponse.json();
                    weeklyDownloads = data.downloads || 0;
                }

                // Calculate maintenance score based on last update
                let maintenanceScore = 50;
                let maintenanceStatus: 'active' | 'stable' | 'lagging' | 'abandoned' = 'stable';
                let updateFrequency = 'Unknown';
                
                if (lastPublished) {
                    const lastUpdate = new Date(lastPublished);
                    const now = new Date();
                    const daysSinceUpdate = Math.floor(
                        (now.getTime() - lastUpdate.getTime()) / (1000 * 60 * 60 * 24)
                    );

                    if (daysSinceUpdate < 30) {
                        maintenanceScore = 100;
                        maintenanceStatus = 'active';
                        updateFrequency = 'Very Active';
                    } else if (daysSinceUpdate < 90) {
                        maintenanceScore = 85;
                        maintenanceStatus = 'active';
                        updateFrequency = 'Active';
                    } else if (daysSinceUpdate < 180) {
                        maintenanceScore = 70;
                        maintenanceStatus = 'stable';
                        updateFrequency = 'Stable';
                    } else if (daysSinceUpdate < 365) {
                        maintenanceScore = 50;
                        maintenanceStatus = 'lagging';
                        updateFrequency = 'Slow';
                    } else {
                        maintenanceScore = 30;
                        maintenanceStatus = 'abandoned';
                        updateFrequency = 'Inactive';
                    }
                }

                // Calculate popularity score based on downloads
                let popularityScore = 50;
                if (monthlyDownloads > 10000000) popularityScore = 100;
                else if (monthlyDownloads > 1000000) popularityScore = 95;
                else if (monthlyDownloads > 500000) popularityScore = 90;
                else if (monthlyDownloads > 100000) popularityScore = 80;
                else if (monthlyDownloads > 50000) popularityScore = 70;
                else if (monthlyDownloads > 10000) popularityScore = 60;
                else if (monthlyDownloads > 1000) popularityScore = 55;

                // Quality score (based on naming conventions, scoped packages get bonus, version count)
                let qualityScore = 75;
                if (packageName.startsWith("@")) qualityScore += 10;
                if (packageName.includes("-")) qualityScore += 5;
                
                // Bonus for packages with many versions (mature)
                const versionCount = versions?.length || 0;
                if (versionCount > 50) qualityScore += 10;
                else if (versionCount > 20) qualityScore += 5;
                else if (versionCount > 5) qualityScore += 2;

                // Cap quality score at 100
                qualityScore = Math.min(100, qualityScore);

                const overallScore = Math.round(
                    (maintenanceScore * 0.4 + popularityScore * 0.35 + qualityScore * 0.25)
                );

                setMetrics({
                    maintenance: maintenanceScore,
                    popularity: popularityScore,
                    quality: qualityScore,
                    overall: overallScore,
                    lastUpdate: lastPublished || "Unknown",
                    weeklyDownloads,
                    monthlyDownloads,
                    stars: Math.round(monthlyDownloads / 1000),
                    versionCount,
                    updateFrequency,
                    maintenanceStatus,
                });
            } catch (err) {
                if ((err as Error).name !== "AbortError") {
                    setError(err as PackageError);
                }
            } finally {
                setIsLoading(false);
            }
        }

        if (packageName) {
            loadHealthData();
        }

        return () => controller.abort();
    }, [packageName, lastPublished, versions]);

    const getScoreColor = (score: number) => {
        if (score >= 80) return "text-success";
        if (score >= 60) return "text-warning";
        return "text-error";
    };

    const getScoreBg = (score: number) => {
        if (score >= 80) return "bg-success/10 border-success/30";
        if (score >= 60) return "bg-warning/10 border-warning/30";
        return "bg-error/10 border-error/30";
    };

    const getMaintenanceStatusColor = (status: string) => {
        switch (status) {
            case 'active': return 'text-success';
            case 'stable': return 'text-accent';
            case 'lagging': return 'text-warning';
            case 'abandoned': return 'text-error';
            default: return 'text-text-muted';
        }
    };

    const getMaintenanceStatusBg = (status: string) => {
        switch (status) {
            case 'active': return 'bg-success/10';
            case 'stable': return 'bg-accent/10';
            case 'lagging': return 'bg-warning/10';
            case 'abandoned': return 'bg-error/10';
            default: return 'bg-bg-tertiary/50';
        }
    };

    const formatNumber = (num: number) => {
        if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
        if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
        return num.toString();
    };

    if (isLoading) {
        return (
            <div className='bg-card-bg border border-card-border rounded-2xl p-6'>
                <div className='flex items-center gap-2 mb-4'>
                    <Activity className='h-5 w-5 text-accent' />
                    <h3 className='text-lg font-semibold text-text-primary'>
                        Package Health
                    </h3>
                </div>
                <div className='h-48 flex items-center justify-center'>
                    <Loader2 className='h-8 w-8 text-accent animate-spin' />
                </div>
            </div>
        );
    }

    if (error || !metrics) {
        return (
            <div className='bg-card-bg border border-card-border rounded-2xl p-6'>
                <div className='flex items-center gap-2 mb-4'>
                    <Activity className='h-5 w-5 text-accent' />
                    <h3 className='text-lg font-semibold text-text-primary'>
                        Package Health
                    </h3>
                </div>
                <div className='text-center py-8 text-text-muted'>
                    <AlertTriangle className='h-12 w-12 mx-auto mb-3' />
                    <p>Unable to calculate health metrics</p>
                </div>
            </div>
        );
    }

    return (
        <div className='bg-card-bg border border-card-border rounded-2xl p-6'>
            <div className='flex items-center justify-between mb-6'>
                <div className='flex items-center gap-2'>
                    <Activity className='h-5 w-5 text-accent' />
                    <h3 className='text-lg font-semibold text-text-primary'>
                        Package Health
                    </h3>
                </div>
            </div>

            {/* Overall Score */}
            <div
                className={`mb-6 p-4 rounded-xl border ${getScoreBg(metrics.overall)}`}
            >
                <div className='flex items-center justify-between'>
                    <div>
                        <p className='text-sm text-text-tertiary mb-1'>
                            Overall Score
                        </p>
                        <p
                            className={`text-4xl font-bold ${getScoreColor(metrics.overall)}`}
                        >
                            {metrics.overall}
                            <span className='text-lg text-text-muted'>/100</span>
                        </p>
                    </div>
                    <div className='p-3 bg-bg-primary/50 rounded-xl'>
                        {metrics.overall >= 80 ? (
                            <CheckCircle className='h-8 w-8 text-success' />
                        ) : metrics.overall >= 60 ? (
                            <AlertTriangle className='h-8 w-8 text-warning' />
                        ) : (
                            <AlertTriangle className='h-8 w-8 text-error' />
                        )}
                    </div>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className='grid grid-cols-3 gap-4 mb-6'>
                <div className='text-center p-3 bg-bg-tertiary/50 rounded-xl'>
                    <Clock className='h-5 w-5 text-text-muted mx-auto mb-2' />
                    <p className='text-2xl font-bold text-text-primary'>
                        {metrics.maintenance}
                    </p>
                    <p className='text-xs text-text-muted'>Maintenance</p>
                </div>
                <div className='text-center p-3 bg-bg-tertiary/50 rounded-xl'>
                    <Users className='h-5 w-5 text-text-muted mx-auto mb-2' />
                    <p className='text-2xl font-bold text-text-primary'>
                        {metrics.popularity}
                    </p>
                    <p className='text-xs text-text-muted'>Popularity</p>
                </div>
                <div className='text-center p-3 bg-bg-tertiary/50 rounded-xl'>
                    <Star className='h-5 w-5 text-text-muted mx-auto mb-2' />
                    <p className='text-2xl font-bold text-text-primary'>
                        {metrics.quality}
                    </p>
                    <p className='text-xs text-text-muted'>Quality</p>
                </div>
            </div>

            {/* Maintenance Status Badge */}
            <div className={`mb-4 p-3 rounded-lg ${getMaintenanceStatusBg(metrics.maintenanceStatus)}`}>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-2'>
                        <TrendingUp className={`h-4 w-4 ${getMaintenanceStatusColor(metrics.maintenanceStatus)}`} />
                        <span className='text-sm font-medium text-text-primary'>
                            Maintenance Status
                        </span>
                    </div>
                    <span className={`text-sm font-semibold capitalize ${getMaintenanceStatusColor(metrics.maintenanceStatus)}`}>
                        {metrics.maintenanceStatus}
                    </span>
                </div>
                <p className='text-xs text-text-secondary mt-1 ml-6'>
                    Update frequency: {metrics.updateFrequency}
                </p>
            </div>

            {/* Stats */}
            <div className='space-y-3 pt-4 border-t border-border'>
                <div className='flex justify-between items-center'>
                    <span className='text-text-secondary text-sm flex items-center gap-2'>
                        <TrendingUp className='h-4 w-4' />
                        Monthly Downloads
                    </span>
                    <span className='font-mono font-medium text-text-primary'>
                        {formatNumber(metrics.monthlyDownloads)}
                    </span>
                </div>
                <div className='flex justify-between items-center'>
                    <span className='text-text-secondary text-sm flex items-center gap-2'>
                        <Users className='h-4 w-4' />
                        Weekly Downloads
                    </span>
                    <span className='font-mono font-medium text-text-primary'>
                        {formatNumber(metrics.weeklyDownloads)}
                    </span>
                </div>
                <div className='flex justify-between items-center'>
                    <span className='text-text-secondary text-sm flex items-center gap-2'>
                        <GitCommit className='h-4 w-4' />
                        Last Update
                    </span>
                    <span className='text-text-primary text-sm'>
                        {new Date(metrics.lastUpdate).toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric'
                        }).replace(/ /g, '-')}
                    </span>
                </div>
            </div>

            {/* Health Indicators */}
            <div className='mt-6 space-y-2'>
                <div
                    className={`text-xs text-center py-2 rounded-lg ${
                        metrics.overall >= 80
                            ? "bg-success/10 text-success"
                            : metrics.overall >= 60
                              ? "bg-warning/10 text-warning"
                              : "bg-error/10 text-error"
                    }`}
                >
                    {metrics.overall >= 80
                        ? "✓ Excellent package health"
                        : metrics.overall >= 60
                          ? "⚠ Package health is acceptable"
                          : "✗ Package needs attention"}
                </div>
            </div>
        </div>
    );
}
