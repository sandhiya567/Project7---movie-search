// SearchBar.js (Fixed event handling)

import React from 'react';

const SearchBar = ({ query, setQuery, onSubmit, typeFilter, onFilterChange }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(e); // Pass the event to the parent component
  };

  const handleTypeChange = (e) => {
    const selectedType = e.target.value;
    onFilterChange(selectedType);
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for movies..."
          className="search-input"
        />
        <button type="submit" className="search-button">Search</button>
      </form>
      
      <div className="filter-container">
        <label htmlFor="type-filter">Filter by type:</label>
        <select 
          id="type-filter" 
          value={typeFilter} 
          onChange={handleTypeChange}
        >
          <option value="">All</option>
          <option value="movie">Movies</option>
          <option value="series">Series</option>
          <option value="episode">Episodes</option>
        </select>
      </div>
    </div>
  );
};

export default SearchBar;