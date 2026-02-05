import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState, useCallback } from 'react';
import { fetchPackageInfo, isValidPackageName } from '@/api/packages';
import type { PackageError } from '@/types';

const QUERY_KEY = 'package';

export function usePackageSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const queryClient = useQueryClient();

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      const trimmed = searchTerm.trim();
      if (trimmed && isValidPackageName(trimmed)) {
        setDebouncedSearchTerm(trimmed);
      } else {
        setDebouncedSearchTerm('');
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Cancel in-flight requests when search term changes
  useEffect(() => {
    return () => {
      queryClient.cancelQueries({ queryKey: [QUERY_KEY] });
    };
  }, [debouncedSearchTerm, queryClient]);

  const query = useQuery({
    queryKey: [QUERY_KEY, debouncedSearchTerm],
    queryFn: ({ signal }) => fetchPackageInfo(debouncedSearchTerm, signal),
    enabled: !!debouncedSearchTerm && isValidPackageName(debouncedSearchTerm),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    retry: (failureCount, error) => {
      // Don't retry on 404 errors
      if (error && typeof error === 'object' && 'type' in error && (error as PackageError).type === 'NOT_FOUND') {
        return false;
      }
      return failureCount < 2;
    },
  });

  const handleSearch = useCallback((value: string) => {
    setSearchTerm(value);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchTerm('');
    setDebouncedSearchTerm('');
  }, []);

  const isValid = !searchTerm || isValidPackageName(searchTerm.trim());

  return {
    searchTerm,
    debouncedSearchTerm,
    handleSearch,
    clearSearch,
    isValid,
    ...query,
  };
}
