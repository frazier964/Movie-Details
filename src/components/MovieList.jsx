import React from "react";
import { useNavigate } from "react-router-dom";
import MovieCard from "./MovieCard";

const MovieList = ({ movies }) => {
  const navigate = useNavigate();

  const handleClick = (imdbID) => {
    navigate(`/movie/${imdbID}`);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
      {movies.length > 0 ? (
        movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onClick={() => handleClick(movie.imdbID)}
          />
        ))
      ) : (
        <p className="text-center text-gray-500 col-span-full">No movies found</p>
      )}
    </div>
  );
};

export default MovieList;
