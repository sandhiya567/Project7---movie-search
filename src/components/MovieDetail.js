import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieDetails } from '../services/api';
import { useFavorites } from '../context/FavoritesContext';

const MovieDetail = () => {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(imdbID);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        const data = await getMovieDetails(imdbID);
        if (data.Response === 'True') {
          setMovie(data);
        } else {
          setError(data.Error || 'Movie not found');
        }
      } catch (err) {
        setError('Failed to fetch movie details');
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [imdbID]);

  const handleFavoriteClick = () => {
    if (favorite) {
      removeFavorite(imdbID);
    } else {
      addFavorite(movie);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!movie) return <div className="error">Movie not found</div>;

  return (
    <div className="movie-detail">
      <div className="movie-detail-header">
        <div className="movie-detail-poster">
          {movie.Poster !== 'N/A' ? (
            <img src={movie.Poster} alt={movie.Title} />
          ) : (
            <div className="no-poster">No Poster Available</div>
          )}
        </div>
        <div className="movie-detail-info">
          <h1>{movie.Title}</h1>
          <div className="movie-meta">
            <span>{movie.Year}</span>
            <span>{movie.Rated}</span>
            <span>{movie.Runtime}</span>
          </div>
          <div className="movie-genres">
            {movie.Genre.split(', ').map((genre, index) => (
              <span key={index} className="genre-tag">{genre}</span>
            ))}
          </div>
          <div className="movie-rating">
            <span>⭐ {movie.imdbRating}/10</span>
            <span>({movie.imdbVotes} votes)</span>
          </div>
          <button 
            onClick={handleFavoriteClick} 
            className={`favorite-btn ${favorite ? 'active' : ''}`}
          >
            {favorite ? '★ Remove from Favorites' : '☆ Add to Favorites'}
          </button>
        </div>
      </div>
      
      <div className="movie-detail-content">
        <div className="movie-plot">
          <h2>Plot</h2>
          <p>{movie.Plot}</p>
        </div>
        
        <div className="movie-cast">
          <h2>Cast</h2>
          <p>{movie.Actors}</p>
        </div>
        
        <div className="movie-details-grid">
          <div className="detail-item">
            <h3>Director</h3>
            <p>{movie.Director}</p>
          </div>
          <div className="detail-item">
            <h3>Writer</h3>
            <p>{movie.Writer}</p>
          </div>
          <div className="detail-item">
            <h3>Language</h3>
            <p>{movie.Language}</p>
          </div>
          <div className="detail-item">
            <h3>Country</h3>
            <p>{movie.Country}</p>
          </div>
          <div className="detail-item">
            <h3>Awards</h3>
            <p>{movie.Awards}</p>
          </div>
          <div className="detail-item">
            <h3>Released</h3>
            <p>{movie.Released}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;