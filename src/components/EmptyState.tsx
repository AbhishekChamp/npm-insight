import { Search, Package, ArrowRight, Sparkles } from "lucide-react";

interface EmptyStateProps {
    hasSearchTerm: boolean;
    onPackageClick?: (packageName: string) => void;
}

export function EmptyState({ hasSearchTerm, onPackageClick }: EmptyStateProps) {
    if (hasSearchTerm) {
        return (
            <div className='flex flex-col items-center justify-center p-12 text-center'>
                <div className='p-4 bg-bg-tertiary rounded-2xl mb-4 animate-pulse'>
                    <Search className='h-8 w-8 text-text-muted' />
                </div>
                <h3 className='text-xl font-semibold text-text-primary mb-2'>
                    Continue typing to search
                </h3>
                <p className='text-text-tertiary max-w-sm'>
                    Enter a complete package name and pause to see results
                </p>
            </div>
        );
    }

    return (
        <div className='flex flex-col items-center justify-center p-12 text-center'>
            <div className='relative mb-6'>
                <div className='absolute inset-0 bg-linear-to-r from-gradient-start to-gradient-end blur-3xl opacity-20 rounded-full' />
                <div className='relative p-8 bg-linear-to-br from-accent/20 to-gradient-end/20 rounded-3xl border border-accent/20'>
                    <Package className='h-14 w-14 text-accent' />
                </div>
            </div>

            <h2 className='text-3xl font-bold text-text-primary mb-3'>
                npm Package Insight
            </h2>

            <p className='text-text-tertiary max-w-xl mb-10 leading-relaxed text-lg'>
                Enter an npm package name above to instantly view its latest
                version, metadata, download trends, bundle size, and
                installation commands.
            </p>

            <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl'>
                {["react", "@types/node", "lodash"].map((pkg) => (
                    <button
                        key={pkg}
                        onClick={() => onPackageClick?.(pkg)}
                        className='group flex items-center justify-between p-4 bg-card-bg border border-card-border 
                       rounded-xl text-text-secondary transition-all duration-200 
                       hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10'
                    >
                        <code className='font-mono text-sm font-medium'>
                            {pkg}
                        </code>
                        <ArrowRight className='h-4 w-4 text-text-muted group-hover:text-accent group-hover:translate-x-1 transition-all' />
                    </button>
                ))}
            </div>

            <div className='mt-10 flex items-center gap-2 text-text-muted text-sm'>
                <Sparkles className='h-4 w-4' />
                <span>
                    Try searching for popular packages like next, typescript, or
                    vue
                </span>
            </div>
        </div>
    );
}
