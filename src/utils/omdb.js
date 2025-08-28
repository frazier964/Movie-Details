const API_KEY = "350ac5f0"; // your OMDB API key
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query) => {
  if (!query) return [];

  try {
    const response = await fetch(`${BASE_URL}?s=${encodeURIComponent(query)}&apikey=${API_KEY}`);
    const data = await response.json();

    if (data.Response === "True") {
      return data.Search; // returns array of movies
    } else {
      return []; // no movies found
    }
  } catch (error) {
    console.error("Error fetching movies:", error);
    return [];
  }
};
