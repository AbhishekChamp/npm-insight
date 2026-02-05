import { Search, X, Command } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  isValid: boolean;
  placeholder?: string;
  onFocus?: () => void;
  onBlur?: () => void;
  isHistoryVisible?: boolean;
  historyCount?: number;
  onHistorySelect?: (index: number) => void;
}

export function SearchInput({ 
  value, 
  onChange, 
  onClear, 
  isValid,
  placeholder = 'Search npm packages (e.g., react, @types/node)',
  onFocus,
  onBlur,
  isHistoryVisible = false,
  historyCount = 0,
  onHistorySelect,
}: SearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Global keyboard shortcut: "/" to focus search
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input or textarea
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      // "/" key to focus search
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleGlobalKeyDown);
    return () => document.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  // Handle arrow key navigation for history
  useEffect(() => {
    if (!isHistoryVisible || historyCount === 0) {
      setSelectedIndex(-1);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => {
          const newIndex = prev < historyCount - 1 ? prev + 1 : 0;
          onHistorySelect?.(newIndex);
          return newIndex;
        });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => {
          const newIndex = prev > 0 ? prev - 1 : historyCount - 1;
          onHistorySelect?.(newIndex);
          return newIndex;
        });
      } else if (e.key === 'Enter' && selectedIndex >= 0) {
        e.preventDefault();
        onHistorySelect?.(selectedIndex);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isHistoryVisible, historyCount, selectedIndex, onHistorySelect]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      // If history is visible, close it first
      if (isHistoryVisible) {
        onBlur?.();
      } else {
        onClear();
      }
    }
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-text-muted" aria-hidden="true" />
        </div>
        
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={onFocus}
          onBlur={() => {
            // Delay blur to allow clicking on history items
            setTimeout(() => onBlur?.(), 200);
          }}
          placeholder={placeholder}
          className="w-full pl-12 pr-24 py-4 bg-bg-secondary border border-border rounded-2xl 
                     text-text-primary placeholder-text-muted 
                     focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent
                     transition-all duration-200 shadow-sm group-hover:shadow-md"
          aria-label="Search npm packages"
          aria-invalid={!isValid}
          aria-describedby={!isValid ? 'search-error' : undefined}
          aria-expanded={isHistoryVisible}
          aria-haspopup="listbox"
        />

        {/* Keyboard shortcut hint */}
        {!value && (
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
            <kbd className="hidden sm:flex items-center gap-1 px-2 py-1 bg-bg-tertiary border border-border rounded text-xs text-text-muted">
              <Command className="h-3 w-3" />
              /
            </kbd>
          </div>
        )}

        {value && (
          <button
            onClick={onClear}
            className="absolute inset-y-0 right-0 pr-4 flex items-center 
                       text-text-muted hover:text-text-primary 
                       hover:bg-bg-tertiary rounded-lg p-1 transition-all"
            aria-label="Clear search"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {!isValid && value && (
        <p id="search-error" className="mt-2 text-sm text-error" role="alert">
          Please enter a valid npm package name
        </p>
      )}

      {/* Keyboard shortcuts hint */}
      <div className="mt-3 flex items-center justify-center gap-4 text-xs text-text-muted">
        <span className="flex items-center gap-1">
          <kbd className="px-1.5 py-0.5 bg-bg-tertiary rounded">/</kbd>
          to focus
        </span>
        <span className="flex items-center gap-1">
          <kbd className="px-1.5 py-0.5 bg-bg-tertiary rounded">Esc</kbd>
          to clear
        </span>
        <span className="flex items-center gap-1">
          <kbd className="px-1.5 py-0.5 bg-bg-tertiary rounded">↑↓</kbd>
          to navigate history
        </span>
      </div>
    </div>
  );
}
