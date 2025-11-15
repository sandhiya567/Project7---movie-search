import React from 'react';
import { useFavorites } from '../context/FavoritesContext';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(movie.imdbID);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    if (favorite) {
      removeFavorite(movie.imdbID);
    } else {
      addFavorite(movie);
    }
  };

  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.imdbID}`}>
        <div className="movie-poster">
          {movie.Poster !== 'N/A' ? (
            <img src={movie.Poster} alt={movie.Title} />
          ) : (
            <div className="no-poster">No Poster Available</div>
          )}
        </div>
        <div className="movie-info">
          <h3>{movie.Title}</h3>
          <p>{movie.Year} • {movie.Type}</p>
        </div>
      </Link>
      <button 
        onClick={handleFavoriteClick} 
        className={`favorite-btn ${favorite ? 'active' : ''}`}
      >
        {favorite ? '★ Remove from Favorites' : '☆ Add to Favorites'}
      </button>
    </div>
  );
};

export default MovieCard;