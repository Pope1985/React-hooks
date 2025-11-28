import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/MovieCard.css';

const MovieDetail = ({ movies }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => String(m.id) === String(id));

  if (!movie) {
    return (
      <div style={{ padding: 40, textAlign: 'center' }}>
        <h2>Movie not found</h2>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 900, margin: '40px auto', padding: 20 }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: 20 }}>
        ← Back
      </button>

      <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
        <img
          src={movie.posterURL}
          alt={movie.title}
          style={{ width: 300, borderRadius: 8, objectFit: 'cover' }}
        />

        <div style={{ flex: 1 }}>
          <h2 style={{ marginTop: 0 }}>{movie.title}</h2>
          <p style={{ color: '#555' }}>{movie.description}</p>
          <p style={{ fontWeight: 700 }}>⭐ {movie.rating}/10</p>

          <div style={{ marginTop: 20 }}>
            <h3>Trailer</h3>
            <div style={{ position: 'relative', paddingTop: '56.25%' }}>
              <iframe
                title={`${movie.title} trailer`}
                src={movie.trailerLink}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  border: 0,
                }}
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
