import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import MovieExpansions from "./pages/MovieExpansions"; // renamed details page
import { searchMovies } from "./utils/omdb";

function App() {
  const [movies, setMovies] = useState([]);

  const handleSearch = async (query) => {
    const results = await searchMovies(query);
    setMovies(results);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <h1 className="text-4xl font-bold text-center py-6 text-indigo-700">
          Movie Database
        </h1>

        <Routes>
          <Route
            path="/"
            element={
              <>
                <SearchBar onSearch={handleSearch} />
                <MovieList movies={movies} />
              </>
            }
          />
          <Route path="/movie/:imdbID" element={<MovieExpansions />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
