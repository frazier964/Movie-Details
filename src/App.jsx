import { useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/MovieDetails";
import { searchMovies } from "./utils/omdb"; // We'll create this

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Fetch movies from OMDB API
  const handleSearch = async (query) => {
    const results = await searchMovies(query);
    setMovies(results);
  };

  // Open a movie detail modal
  const handleSelectMovie = (movie) => {
    setSelectedMovie(movie);
  };

  // Close modal
  const handleCloseModal = () => {
    setSelectedMovie(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-center py-6 text-indigo-700">
        Movie Database
      </h1>

      <SearchBar onSearch={handleSearch} />

      <MovieList movies={movies} onSelectMovie={handleSelectMovie} />

      {selectedMovie && (
        <MovieDetails movie={selectedMovie} onClose={handleCloseModal} />
      )}
    </div>
  );
}

export default App;
