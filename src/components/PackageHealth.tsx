import { useEffect, useState } from "react";
import {
    Activity,
    Clock,
    Users,
    Star,
    AlertTriangle,
    CheckCircle,
    Loader2,
} from "lucide-react";
import type { PackageError } from "@/types";

interface PackageHealthProps {
    packageName: string;
    lastPublished?: string;
}

interface HealthMetrics {
    maintenance: number;
    popularity: number;
    quality: number;
    overall: number;
    lastUpdate: string;
    weeklyDownloads: number;
    stars: number;
}

export function PackageHealth({
    packageName,
    lastPublished,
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
                const downloadsResponse = await fetch(
                    `https://api.npmjs.org/downloads/point/last-month/${encodeURIComponent(packageName)}`,
                    { signal: controller.signal },
                );

                let weeklyDownloads = 0;
                if (downloadsResponse.ok) {
                    const downloadsData = await downloadsResponse.json();
                    weeklyDownloads = Math.round(downloadsData.downloads / 4);
                }

                // Calculate maintenance score based on last update
                let maintenanceScore = 50;
                if (lastPublished) {
                    const lastUpdate = new Date(lastPublished);
                    const now = new Date();
                    const daysSinceUpdate =
                        (now.getTime() - lastUpdate.getTime()) /
                        (1000 * 60 * 60 * 24);

                    if (daysSinceUpdate < 30) maintenanceScore = 100;
                    else if (daysSinceUpdate < 90) maintenanceScore = 85;
                    else if (daysSinceUpdate < 180) maintenanceScore = 70;
                    else if (daysSinceUpdate < 365) maintenanceScore = 50;
                    else maintenanceScore = 30;
                }

                // Calculate popularity score based on downloads
                let popularityScore = 50;
                const monthlyDownloads = weeklyDownloads * 4;
                if (monthlyDownloads > 10000000) popularityScore = 100;
                else if (monthlyDownloads > 1000000) popularityScore = 90;
                else if (monthlyDownloads > 100000) popularityScore = 80;
                else if (monthlyDownloads > 10000) popularityScore = 70;
                else if (monthlyDownloads > 1000) popularityScore = 60;

                // Quality score (based on naming conventions, scoped packages get bonus)
                let qualityScore = 75;
                if (packageName.startsWith("@")) qualityScore += 10;
                if (packageName.includes("-")) qualityScore += 5;

                const overallScore = Math.round(
                    (maintenanceScore + popularityScore + qualityScore) / 3,
                );

                setMetrics({
                    maintenance: maintenanceScore,
                    popularity: popularityScore,
                    quality: qualityScore,
                    overall: overallScore,
                    lastUpdate: lastPublished || "Unknown",
                    weeklyDownloads,
                    stars: Math.round(weeklyDownloads / 100),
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
    }, [packageName, lastPublished]);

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

            {/* Stats */}
            <div className='space-y-3 pt-4 border-t border-border'>
                <div className='flex justify-between items-center'>
                    <span className='text-text-secondary text-sm'>
                        Weekly Downloads
                    </span>
                    <span className='font-mono font-medium text-text-primary'>
                        {formatNumber(metrics.weeklyDownloads)}
                    </span>
                </div>
                <div className='flex justify-between items-center'>
                    <span className='text-text-secondary text-sm'>
                        Last Update
                    </span>
                    <span className='text-text-primary text-sm'>
                        {new Date(metrics.lastUpdate).toLocaleDateString()}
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
