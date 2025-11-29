import { useState, useEffect } from 'react';

interface SearchResult {
  id: string;
  label: string;
  lat: number;
  lon: number;
}

export const useGeocodingSearch = (delay = 500) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`,
          {
            headers: {
              'User-Agent': 'AOI-Map-Tool/1.0',
            },
          }
        );

        if (!response.ok) throw new Error('Search failed');

        const data = await response.json();

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const normalizedResults = data.map((item: any) => ({
          id: item.place_id || Math.random().toString(),
          label: item.display_name,
          lat: parseFloat(item.lat),
          lon: parseFloat(item.lon),
        }));

        setResults(normalizedResults);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch results');
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [query, delay]);

  return { query, setQuery, results, isLoading, error, setResults };
};
