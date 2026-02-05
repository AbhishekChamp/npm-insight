import { AlertCircle, WifiOff, Server, HelpCircle } from 'lucide-react';
import type { PackageError } from '@/types';

interface ErrorDisplayProps {
  error: PackageError;
  onRetry?: () => void;
}

export function ErrorDisplay({ error, onRetry }: ErrorDisplayProps) {
  const getErrorContent = () => {
    switch (error.type) {
      case 'NOT_FOUND':
        return {
          icon: HelpCircle,
          title: 'Package Not Found',
          description: error.message,
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning/30',
        };
      case 'NETWORK_ERROR':
        return {
          icon: WifiOff,
          title: 'Network Error',
          description: error.message || 'Please check your internet connection and try again.',
          color: 'text-error',
          bgColor: 'bg-error/10',
          borderColor: 'border-error/30',
        };
      case 'API_ERROR':
        return {
          icon: Server,
          title: 'API Error',
          description: error.message || 'The package registry is temporarily unavailable.',
          color: 'text-error',
          bgColor: 'bg-error/10',
          borderColor: 'border-error/30',
        };
      default:
        return {
          icon: AlertCircle,
          title: 'Something Went Wrong',
          description: error.message || 'An unexpected error occurred. Please try again.',
          color: 'text-error',
          bgColor: 'bg-error/10',
          borderColor: 'border-error/30',
        };
    }
  };

  const content = getErrorContent();
  const Icon = content.icon;

  return (
    <div className="bg-card-bg border border-card-border rounded-2xl p-8 text-center">
      <div className={`inline-flex p-4 ${content.bgColor} ${content.borderColor} border rounded-2xl mb-6`}>
        <Icon className={`h-10 w-10 ${content.color}`} />
      </div>
      
      <h3 className="text-xl font-bold text-text-primary mb-3">
        {content.title}
      </h3>
      
      <p className="text-text-secondary max-w-md mx-auto mb-6">
        {content.description}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-white rounded-xl 
                     font-semibold transition-all duration-200 shadow-lg shadow-accent/30"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
