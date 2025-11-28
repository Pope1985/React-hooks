import { useState, useMemo } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import MovieList from './components/MovieList';
import Filter from './components/Filter';
import AddMovieForm from './components/AddMovieForm';
import MovieDetail from './components/MovieDetail';

function App() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: 'The Shawshank Redemption',
      description:
        'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
      posterURL:
        'https://m.media-amazon.com/images/M/MV5BNDA4c1BpHe-VyZj4xNzUtNDY1Ni00MGI1LWFlYzgtMDJjM2MyNjk4OTg1XkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SY500_.jpg',
      rating: 9.3,
      trailerLink: 'https://www.youtube.com/embed/NmzuHjWmXOc',
    },
    {
      id: 2,
      title: 'The Dark Knight',
      description:
        'When the menace known as the Joker wreaks havoc on Gotham, Batman must accept one of the greatest psychological challenges.',
      posterURL:
        'https://m.media-amazon.com/images/M/MV5BMTk4ODQzNDY3Ml5BMl5BanBnXkFtZTcwODA0NTMyNw@@._V1_SX500_.jpg',
      rating: 9.0,
      trailerLink: 'https://www.youtube.com/embed/EXeTwQWrcwY',
    },
    {
      id: 3,
      title: 'Inception',
      description:
        'A skilled thief who steals corporate secrets through dreaming technology is given the inverse task of planting an idea.',
      posterURL:
        'https://m.media-amazon.com/images/M/MV5BMjAxMzc4NzU5NV5BMl5BanBnXkFtZTcwODk2ODE0Mw@@._V1_SY500_.jpg',
      rating: 8.8,
      trailerLink: 'https://www.youtube.com/embed/8hP9D6kZseM',
    },
    {
      id: 4,
      title: 'Pulp Fiction',
      description:
        'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.',
      posterURL:
        'https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItMDJmMTg0c2FlNGYxXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SY500_.jpg',
      rating: 8.9,
      trailerLink: 'https://www.youtube.com/embed/s7EdQ4FqbhY',
    },
  ]);

  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');

  // Filter movies using useMemo for better performance
  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const titleMatch = movie.title
        .toLowerCase()
        .includes(titleFilter.toLowerCase());
      const ratingMatch = ratingFilter === '' || movie.rating >= parseFloat(ratingFilter);
      return titleMatch && ratingMatch;
    });
  }, [movies, titleFilter, ratingFilter]);

  const handleAddMovie = (newMovie) => {
    const movieWithId = {
      ...newMovie,
      id: Math.max(...movies.map((m) => m.id), 0) + 1,
    };
    setMovies((prev) => [...prev, movieWithId]);
  };

  const handleDeleteMovie = (id) => {
    setMovies((prev) => prev.filter((movie) => movie.id !== id));
  };

  function Home() {
    return (
      <div className="app">
        <header className="app-header">
          <h1>🎬 My Movie Collection</h1>
          <p>Manage and discover your favorite movies</p>
        </header>

        <main className="app-main">
          <AddMovieForm onAddMovie={handleAddMovie} />

          <Filter
            titleFilter={titleFilter}
            ratingFilter={ratingFilter}
            onTitleChange={setTitleFilter}
            onRatingChange={setRatingFilter}
          />

          <MovieList movies={filteredMovies} onDeleteMovie={handleDeleteMovie} />
        </main>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movies/:id" element={<MovieDetail movies={movies} />} />
    </Routes>
  );
}

export default App;
