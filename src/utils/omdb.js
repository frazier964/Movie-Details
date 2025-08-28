const API_KEY = "350ac5f0"; // Your API key
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query) => {
  if (!query) return [];
  const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${query}`);
  const data = await res.json();
  return data.Search || [];
};

export const getMovieById = async (id) => {
  const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`);
  const data = await res.json();
  return data;
};
