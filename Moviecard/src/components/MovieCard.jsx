import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/MovieCard.css';

const MovieCard = ({ movie, onDelete }) => {
  return (
    <div className="movie-card-wrapper">
      <Link to={`/movies/${movie.id}`} className="movie-card-link">
        <div className="movie-card">
          <img src={movie.posterURL} alt={movie.title} className="movie-poster" />
          <div className="movie-info">
            <h3 className="movie-title">{movie.title}</h3>
            <p className="movie-description">{movie.description}</p>
            <div className="movie-rating">
              <span className="rating-label">Rating:</span>
              <span className="rating-value">⭐ {movie.rating}/10</span>
            </div>
          </div>
        </div>
      </Link>

      {onDelete && (
        <div style={{ marginTop: 8 }}>
          <button className="delete-btn" onClick={onDelete}>
            Remove
          </button>
        </div>
      )}
    </div>
  );
};

export default MovieCard;
