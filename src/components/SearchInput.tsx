import { Search, X } from 'lucide-react';
import { useRef, useEffect } from 'react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  isValid: boolean;
  placeholder?: string;
}

export function SearchInput({ 
  value, 
  onChange, 
  onClear, 
  isValid,
  placeholder = 'Search npm packages (e.g., react, @types/node)' 
}: SearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClear();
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
          placeholder={placeholder}
          className="w-full pl-12 pr-12 py-4 bg-bg-secondary border border-border rounded-2xl 
                     text-text-primary placeholder-text-muted 
                     focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent
                     transition-all duration-200 shadow-sm group-hover:shadow-md"
          aria-label="Search npm packages"
          aria-invalid={!isValid}
          aria-describedby={!isValid ? 'search-error' : undefined}
        />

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
    </div>
  );
}
