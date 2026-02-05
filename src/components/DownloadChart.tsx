import { useEffect, useState } from "react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import { TrendingUp, Calendar, Loader2 } from "lucide-react";
import { fetchDownloadRange } from "@/api/downloads";
import { ErrorDisplay } from "./ErrorDisplay";
import type { PackageError } from "@/types";

type TimeRange = "last-week" | "last-month" | "last-quarter" | "last-year";

interface DownloadChartProps {
    packageName: string;
}

const timeRangeConfig: Record<
    TimeRange,
    { label: string; days: number; aggregation: number }
> = {
    "last-week": { label: "Last 7 days", days: 7, aggregation: 1 },
    "last-month": { label: "Last 30 days", days: 30, aggregation: 3 },
    "last-quarter": { label: "Last 90 days", days: 90, aggregation: 7 },
    "last-year": { label: "Last year", days: 365, aggregation: 30 },
};

export function DownloadChart({ packageName }: DownloadChartProps) {
    const [timeRange, setTimeRange] = useState<TimeRange>("last-month");
    const [data, setData] = useState<
        Array<{ date: string; downloads: number }>
    >([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<PackageError | null>(null);
    const [totalDownloads, setTotalDownloads] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        async function loadData() {
            setIsLoading(true);
            setError(null);

            try {
                const result = await fetchDownloadRange(
                    packageName,
                    timeRange,
                    controller.signal,
                );

                const config = timeRangeConfig[timeRange];

                // Aggregate data based on time range
                const aggregatedData = result.downloads.reduce(
                    (
                        acc: Array<{ date: string; downloads: number }>,
                        curr,
                        index,
                    ) => {
                        const bucketIndex = Math.floor(
                            index / config.aggregation,
                        );
                        if (!acc[bucketIndex]) {
                            acc[bucketIndex] = {
                                date: curr.day,
                                downloads: 0,
                            };
                        }
                        acc[bucketIndex].downloads += curr.downloads;
                        return acc;
                    },
                    [],
                );

                setData(aggregatedData);
                const total = result.downloads.reduce(
                    (sum, d) => sum + d.downloads,
                    0,
                );
                setTotalDownloads(total);
            } catch (err) {
                if ((err as Error).name !== "AbortError") {
                    setError(err as PackageError);
                }
            } finally {
                setIsLoading(false);
            }
        }

        if (packageName) {
            loadData();
        }

        return () => controller.abort();
    }, [packageName, timeRange]);

    const formatNumber = (num: number) => {
        if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
        if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
        return num.toString();
    };

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        if (timeRange === "last-year") {
            return date.toLocaleDateString("en-US", {
                month: "short",
            });
        }
        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
        });
    };

    if (isLoading) {
        return (
            <div className='bg-card-bg border border-card-border rounded-2xl p-6'>
                <div className='flex items-center gap-2 mb-4'>
                    <TrendingUp className='h-5 w-5 text-accent' />
                    <h3 className='text-lg font-semibold text-text-primary'>
                        Download Trends
                    </h3>
                </div>
                <div className='h-64 flex items-center justify-center'>
                    <Loader2 className='h-8 w-8 text-accent animate-spin' />
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className='bg-card-bg border border-card-border rounded-2xl p-6'>
                <div className='flex items-center gap-2 mb-4'>
                    <TrendingUp className='h-5 w-5 text-accent' />
                    <h3 className='text-lg font-semibold text-text-primary'>
                        Download Trends
                    </h3>
                </div>
                <ErrorDisplay
                    error={error}
                    onRetry={() => window.location.reload()}
                />
            </div>
        );
    }

    return (
        <div className='bg-card-bg border border-card-border rounded-2xl p-6'>
            <div className='flex items-center justify-between mb-6'>
                <div className='flex items-center gap-2'>
                    <TrendingUp className='h-5 w-5 text-accent' />
                    <h3 className='text-lg font-semibold text-text-primary'>
                        Download Trends
                    </h3>
                </div>
                <div className='flex items-center gap-2 text-text-tertiary'>
                    <Calendar className='h-4 w-4' />
                    <span className='text-sm'>
                        {timeRangeConfig[timeRange].label}
                    </span>
                </div>
            </div>

            {/* Time Range Filters */}
            <div className='flex gap-2 mb-6 overflow-x-auto pb-2'>
                {(Object.keys(timeRangeConfig) as TimeRange[]).map((range) => (
                    <button
                        key={range}
                        onClick={() => setTimeRange(range)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap
                            ${
                                timeRange === range
                                    ? "bg-accent text-white shadow-md"
                                    : "bg-bg-tertiary text-text-secondary hover:bg-border-light"
                            }`}
                    >
                        {timeRangeConfig[range].label}
                    </button>
                ))}
            </div>

            {/* Stats Card */}
            <div className='mb-6 p-4 bg-linear-to-r from-accent/10 to-gradient-end/10 rounded-xl border border-accent/20'>
                <p className='text-sm text-text-tertiary mb-1'>
                    Total Downloads ({timeRangeConfig[timeRange].label})
                </p>
                <p className='text-3xl font-bold text-text-primary'>
                    {formatNumber(totalDownloads)}
                </p>
            </div>

            {/* Chart */}
            <div className='h-64'>
                <ResponsiveContainer width='100%' height='100%'>
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient
                                id='colorDownloads'
                                x1='0'
                                y1='0'
                                x2='0'
                                y2='1'
                            >
                                <stop
                                    offset='5%'
                                    stopColor='var(--color-accent)'
                                    stopOpacity={0.3}
                                />
                                <stop
                                    offset='95%'
                                    stopColor='var(--color-accent)'
                                    stopOpacity={0}
                                />
                            </linearGradient>
                        </defs>
                        <CartesianGrid
                            strokeDasharray='3 3'
                            stroke='var(--color-border)'
                        />
                        <XAxis
                            dataKey='date'
                            tickFormatter={formatDate}
                            stroke='var(--color-text-muted)'
                            tick={{
                                fill: "var(--color-text-muted)",
                                fontSize: 12,
                            }}
                        />
                        <YAxis
                            tickFormatter={formatNumber}
                            stroke='var(--color-text-muted)'
                            tick={{
                                fill: "var(--color-text-muted)",
                                fontSize: 12,
                            }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "var(--color-bg-secondary)",
                                border: "1px solid var(--color-border)",
                                borderRadius: "8px",
                                color: "var(--color-text-primary)",
                            }}
                            formatter={(value: number | undefined) =>
                                value !== undefined
                                    ? [formatNumber(value), "Downloads"]
                                    : ["--", "Downloads"]
                            }
                            labelFormatter={(label) =>
                                formatDate(label as string)
                            }
                        />
                        <Area
                            type='monotone'
                            dataKey='downloads'
                            stroke='var(--color-accent)'
                            fillOpacity={1}
                            fill='url(#colorDownloads)'
                            strokeWidth={2}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
