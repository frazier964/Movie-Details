// src/pages/MovieExpansions.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ReactPlayer from "react-player";

function MovieExpansions() {
  const { imdbID } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    // Fetch movie details from OMDB
    fetch(`https://www.omdbapi.com/?i=${imdbID}&apikey=350ac5f0`)
      .then((res) => res.json())
      .then((data) => setMovie(data));
  }, [imdbID]);

  if (!movie) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
      >
        Back
      </button>

      <h1 className="text-3xl font-bold mb-2">{movie.Title}</h1>
      <p className="mb-4">{movie.Plot}</p>
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : ""}
        alt={movie.Title}
        className="mb-4 w-64 rounded shadow"
      />

      <h2 className="text-2xl font-semibold mb-2">Watch Trailer</h2>
      <div className="aspect-video">
        <ReactPlayer
          url={`https://www.youtube.com/results?search_query=${movie.Title}+trailer`}
          controls
          width="100%"
          height="100%"
        />
      </div>
    </div>
  );
}

export default MovieExpansions;
