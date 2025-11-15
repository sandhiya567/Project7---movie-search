// App.js (Fixed event handling)

import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { searchMovies } from './services/api';
import { FavoritesProvider, useFavorites } from './context/FavoritesContext';
import SearchBar from './components/SearchBar';
import MovieCard from './components/MovieCard';
import MovieDetail from './components/MovieDetail';
import Pagination from './components/Pagination';
import './App.css';

const AppContent = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [activeQuery, setActiveQuery] = useState('marvel');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [typeFilter, setTypeFilter] = useState('');
  const { favorites } = useFavorites();

  const resultsPerPage = 10;
  const totalPages = Math.ceil(totalResults / resultsPerPage);

  // Wrap handleSearch with useCallback to stabilize it
  const handleSearch = useCallback(async (searchQuery, page = 1, type = typeFilter) => {
    if (!searchQuery.trim()) return;
    
    try {
      setLoading(true);
      setError(null);
      setCurrentPage(page);
      
      const data = await searchMovies(searchQuery, page, type);
      
      if (data.Response === 'True') {
        setMovies(data.Search || []);
        setTotalResults(parseInt(data.totalResults) || 0);
      } else {
        setMovies([]);
        setTotalResults(0);
        setError(data.Error || 'No results found');
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again later.');
      setMovies([]);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  }, [typeFilter]); // Include dependencies that handleSearch uses

  // Initial load and when activeQuery or typeFilter changes
  useEffect(() => {
    if (activeQuery) {
      handleSearch(activeQuery, 1, typeFilter);
    }
  }, [activeQuery, typeFilter, handleSearch]); // Now includes handleSearch in dependencies

  const handlePageChange = useCallback((page) => {
    handleSearch(activeQuery, page, typeFilter);
  }, [activeQuery, typeFilter, handleSearch]);

  const handleFilterChange = useCallback((type) => {
    setTypeFilter(type);
  }, []);

  // Fixed handleSubmit to properly handle the event
  const handleSubmit = useCallback((e) => {
    if (e) {
      e.preventDefault(); // Prevent default form submission
    }
    if (query.trim()) {
      setActiveQuery(query);
    }
  }, [query]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Movie Search App</h1>
        <nav>
          <a href="/" className="nav-link">Search</a>
          <a href="/favorites" className="nav-link">Favorites ({favorites.length})</a>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route 
            path="/" 
            element={
              <div className="search-page">
                <SearchBar 
                  query={query}
                  setQuery={setQuery}
                  onSubmit={handleSubmit}
                  typeFilter={typeFilter}  // Pass typeFilter to SearchBar
                  onFilterChange={handleFilterChange} 
                />
                
                {loading && <div className="loading">Loading...</div>}
                {error && <div className="error">{error}</div>}
                
                {movies.length > 0 && (
                  <>
                    <div className="results-info">
                      Showing {movies.length} of {totalResults} results for "{activeQuery}"
                    </div>
                    
                    <div className="movies-grid">
                      {movies.map(movie => (
                        <MovieCard key={movie.imdbID} movie={movie} />
                      ))}
                    </div>
                    
                    {totalPages > 1 && (
                      <Pagination 
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                      />
                    )}
                  </>
                )}
                
                {!loading && !error && movies.length === 0 && (
                  <div className="welcome-message">
                    <h2>Welcome to Movie Search App</h2>
                    <p>Search for your favorite movies using the search bar above</p>
                    <p>Currently showing: {activeQuery} movies</p>
                  </div>
                )}
              </div>
            } 
          />
          
          <Route 
            path="/movie/:imdbID" 
            element={<MovieDetail />} 
          />
          
          <Route 
            path="/favorites" 
            element={
              <div className="favorites-page">
                <h2>Your Favorite Movies</h2>
                
                {favorites.length === 0 ? (
                  <div className="no-favorites">
                    You haven't added any movies to your favorites yet.
                  </div>
                ) : (
                  <div className="movies-grid">
                    {favorites.map(movie => (
                      <MovieCard key={movie.imdbID} movie={movie} />
                    ))}
                  </div>
                )}
              </div>
            } 
          />
        </Routes>
      </main>
      
      <footer className="app-footer">
        <p>Movie Search App • Data provided by OMDB API</p>
      </footer>
    </div>
  );
};

function App() {
  return (
    <Router>
      <FavoritesProvider>
        <AppContent />
      </FavoritesProvider>
    </Router>
  );
}

export default App;