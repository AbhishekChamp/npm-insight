import { History, X, Clock, Package, Trash2 } from 'lucide-react';
import type { SearchHistoryItem } from '@/hooks/useSearchHistory';

interface SearchHistoryProps {
  history: SearchHistoryItem[];
  onSelect: (packageName: string) => void;
  onRemove: (packageName: string) => void;
  onClear: () => void;
  isVisible: boolean;
}

export function SearchHistory({
  history,
  onSelect,
  onRemove,
  onClear,
  isVisible,
}: SearchHistoryProps) {
  if (!isVisible || history.length === 0) {
    return null;
  }

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return date.toLocaleDateString();
  };

  return (
    <div className="bg-card-bg border border-card-border rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <History className="h-5 w-5 text-accent" />
          <h3 className="text-lg font-semibold text-text-primary">Recent Searches</h3>
        </div>
        <button
          onClick={onClear}
          className="flex items-center gap-1.5 text-sm text-text-muted hover:text-error transition-colors"
          aria-label="Clear all history"
        >
          <Trash2 className="h-4 w-4" />
          Clear
        </button>
      </div>

      <div className="space-y-2">
        {history.map((item) => (
          <div
            key={item.packageName}
            className="group flex items-center justify-between p-3 bg-bg-tertiary/50 hover:bg-bg-tertiary rounded-xl transition-colors cursor-pointer"
            onClick={() => onSelect(item.packageName)}
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Package className="h-4 w-4 text-accent" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-text-primary truncate">
                  {item.packageName}
                </p>
                {item.description && (
                  <p className="text-xs text-text-muted truncate">
                    {item.description}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 ml-2">
              <div className="flex items-center gap-1 text-xs text-text-muted">
                <Clock className="h-3 w-3" />
                {formatTime(item.timestamp)}
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(item.packageName);
                }}
                className="p-1.5 text-text-muted hover:text-error hover:bg-error/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                aria-label={`Remove ${item.packageName} from history`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 text-center">
        <p className="text-xs text-text-muted">
          Press <kbd className="px-2 py-0.5 bg-bg-tertiary rounded text-text-secondary">↓</kbd> to navigate
        </p>
      </div>
    </div>
  );
}
