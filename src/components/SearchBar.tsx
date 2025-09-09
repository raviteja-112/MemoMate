import React from 'react';
import { FaSearch } from 'react-icons/fa';

interface SearchBarProps {
  searchTerm: string;
  onSearch: (term: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, onSearch }) => {
  return (
    <div className="flex items-center p-3 border border-zinc-600 rounded-lg bg-zinc-800 mb-4 shadow-sm">
      <input
        type="text"
        placeholder="Search in titles and descriptions..."
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
        className="flex-1 p-2 border-none bg-transparent text-zinc-100 focus:outline-none placeholder-zinc-400"
      />
      <FaSearch className="ml-2 text-zinc-400" />
    </div>
  );
};

export default SearchBar;
