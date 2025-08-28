// src/utils/omdb.js
export const searchMovies = async (query) => {
  if (!query) return [];
  try {
    const res = await fetch(
      `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=350ac5f0`
    );
    const data = await res.json();
    if (data.Response === "True") {
      return data.Search; // Array of movies
    } else {
      return [];
    }
  } catch (error) {
    console.error("Error fetching movies:", error);
    return [];
  }
};
