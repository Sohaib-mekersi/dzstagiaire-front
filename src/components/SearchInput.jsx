import React, { useState } from 'react';
import { FiSearch } from 'react-icons/fi';

const SearchInput = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Recherche :', searchTerm);
    // Ajoutez votre logique de recherche ici
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full max-w-md mx-auto">
      <div className="relative">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search ..."
          className="w-[60%] px-2 py-1 pl-12 pr-10 text-gray-700 bg-white border border-gray-300 rounded-lg focus:outline-none  focus:border-transparent transition-all duration-200"
        />

        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
          <FiSearch className="w-4 h-4" />
        </div>
      </div>
    </form>
  );
};

export default SearchInput;
