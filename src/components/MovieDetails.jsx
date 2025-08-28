import React from "react";

const MovieDetails = ({ movie, onClose }) => {
  if (!movie) return null; // Don't render if no movie is selected

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-lg w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-700 hover:text-gray-900 font-bold text-xl"
        >
          &times;
        </button>

        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder.png"}
          alt={movie.Title}
          className="w-full h-64 object-cover rounded-md mb-4"
        />

        <h2 className="text-2xl font-bold mb-2">{movie.Title}</h2>
        <p className="text-gray-600 mb-1">
          <strong>Year:</strong> {movie.Year}
        </p>
        {movie.Genre && (
          <p className="text-gray-600 mb-1">
            <strong>Genre:</strong> {movie.Genre}
          </p>
        )}
        {movie.Plot && (
          <p className="text-gray-700 mt-2">
            <strong>Plot:</strong> {movie.Plot}
          </p>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;
