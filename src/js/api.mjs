const BASE_URL = "https://api.themoviedb.org/3";

const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

console.log("TMDB token loaded:", Boolean(TOKEN));


async function fetchFromTMDB(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(
      `TMDB request failed: ${response.status} ${response.statusText}`
    );
  }

  return response.json();
}

export async function getTrendingMovies() {
  return fetchFromTMDB("/trending/movie/week");
}


export function searchMovies(query) {
  const encodedQuery = encodeURIComponent(query);

  return fetchFromTMDB(
    `/search/movie?query=${encodedQuery}&include_adult=false`
  );
}

export function getGenres() {
  return fetchFromTMDB("/genre/movie/list");
}

export function getMovieDetails(movieId) {
  return fetchFromTMDB(`/movie/${movieId}`);
}

export function getMovieCredits(movieId) {
  return fetchFromTMDB(`/movie/${movieId}/credits`);
}

export function getMovieVideos(movieId) {
  return fetchFromTMDB(`/movie/${movieId}/videos`);
}