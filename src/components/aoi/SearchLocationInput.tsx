import React, { useState, useRef, useEffect } from 'react';
import { useGeocodingSearch } from '../../hooks/useGeocodingSearch';

interface SearchLocationInputProps {
  onSelectLocation: (lat: number, lon: number) => void;
  placeholder?: string;
}

export const SearchLocationInput: React.FC<SearchLocationInputProps> = ({
  onSelectLocation,
  placeholder = 'Search for a city, town...',
}) => {
  const { query, setQuery, results, isLoading, setResults } = useGeocodingSearch();
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (lat: number, lon: number, label: string) => {
    onSelectLocation(lat, lon);
    setQuery(label); // Update input with selected label
    setIsOpen(false);
    setResults([]); // Clear results to hide dropdown
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      <div className="flex items-center gap-3 mb-1">
        <svg
          className="text-gray-400 shrink-0"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          type="text"
          placeholder={placeholder}
          className="w-full text-sm font-semibold text-gray-800 placeholder-gray-800 outline-none bg-transparent"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
        />
        {isLoading && (
          <div className="animate-spin h-4 w-4 border-2 border-gray-300 border-t-orange-600 rounded-full shrink-0"></div>
        )}
      </div>

      {/* Dropdown Results */}
      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">
          {results.map((result) => (
            <div
              key={result.id}
              className="px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-900 cursor-pointer border-b border-gray-100 last:border-0"
              onClick={() => handleSelect(result.lat, result.lon, result.label)}
            >
              {result.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
