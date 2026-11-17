import React from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (query: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search games by name, category, or features...',
  className = '',
}) => {
  return (
    <div className={`relative flex items-center w-full ${className}`}>
      <div className="absolute left-4 text-gray-400 pointer-events-none">
        <Search className="w-5 h-5 text-[#8B35F5]" />
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white text-[#252A35] text-sm sm:text-base rounded-full pl-12 pr-12 py-3.5 sm:py-4 shadow-sm border border-gray-200 focus:border-[#D900E8] focus:ring-2 focus:ring-[#8B35F5]/20 outline-none transition-all placeholder:text-gray-400"
      />

      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-4 p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          title="Clear search"
          aria-label="Clear search"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

