/*
 * MovieScope - OMDb API Integration
 *
 * I added OMDb as a second API to display IMDb and Rotten Tomatoes
 * ratings alongside the movie information retrieved from TMDB.
 */

const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY;

const OMDB_BASE_URL = "https://www.omdbapi.com/";

/*
 * Retrieve additional ratings for the selected movie.
 * I use the IMDb ID from TMDB to make sure both APIs
 * return information about the same movie.
 */
export async function getOMDbMovie(imdbId) {
  if (!imdbId) {
    return null;
  }

  if (!OMDB_API_KEY) {
    throw new Error("OMDb API key is missing.");
  }

  const url = new URL(OMDB_BASE_URL);

  // Build the request parameters separately to avoid malformed URLs.
  url.searchParams.set("apikey", OMDB_API_KEY);
  url.searchParams.set("i", imdbId);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`OMDb API request failed: ${response.status}`);
  }

  const data = await response.json();

  // OMDb can report an unsuccessful request even when HTTP returns 200.
  if (data.Response === "False") {
    throw new Error(data.Error || "Movie not found.");
  }

  return data;
}