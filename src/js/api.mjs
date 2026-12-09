/*
 * MovieScope - TMDB API Integration
 *
 * I created this module to keep all TMDB requests in one place
 * instead of repeating fetch logic across different parts of MovieScope.
 *
 * The homepage uses it to retrieve trending movies, search results,
 * and genres, while the movie-details page uses it to retrieve
 * descriptions, metadata, cast information, and trailers.
 *
 * Keeping these requests together makes it easier to maintain the
 * application and troubleshoot API-related problems.
 */

const BASE_URL = "https://api.themoviedb.org/3";

// I use a Vite environment variable to keep the TMDB token
// out of the source code committed to GitHub.
// Note: VITE_ variables are still exposed in the browser build.
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

/*
 * I use this shared function for all TMDB requests.
 *
 * During development, I encountered authentication and network
 * errors, so I added specific checks to make those problems
 * easier to identify instead of receiving unclear fetch errors.
 *
 * Each API function below only needs to provide its endpoint.
 */
async function fetchFromTMDB(endpoint) {
  if (!TOKEN) {
    throw new Error("TMDB API token is missing.");
  }

  let response;

  try {
    response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        accept: "application/json",
      },
    });
  } catch (error) {
    // A failed connection should produce a meaningful error
    // that MovieScope can handle without crashing the page.
    throw new Error("Network error: Unable to connect to TMDB.", {
      cause: error,
    });
  }

  // I added this check after troubleshooting authentication
  // problems while configuring TMDB for MovieScope.
  if (response.status === 401) {
    throw new Error("TMDB authentication failed.");
  }

  // TMDB may limit requests, so I handle that separately
  // instead of treating every unsuccessful response the same.
  if (response.status === 429) {
    throw new Error("Too many requests. Please try again later.");
  }

  // Catch any other unsuccessful response before attempting
  // to process the returned data.
  if (!response.ok) {
    throw new Error(`TMDB request failed: ${response.status}`);
  }

  return response.json();
}

/*
 * Homepage: Trending Movies
 *
 * I use weekly trending movies as the starting content
 * so visitors can discover movies without searching first.
 */
export async function getTrendingMovies() {
  return fetchFromTMDB("/trending/movie/week");
}

/*
 * Movie Search
 *
 * This function receives the search term from search.mjs.
 * I encode the query so spaces and special characters
 * don't interfere with the API request.
 *
 * Adult content is excluded from the search results.
 */
export function searchMovies(query) {
  const encodedQuery = encodeURIComponent(query);

  return fetchFromTMDB(
    `/search/movie?query=${encodedQuery}&include_adult=false`,
  );
}

/*
 * Genre Filtering
 *
 * Rather than hardcoding movie genres into the HTML,
 * I retrieve the available genres from TMDB.
 *
 * filters.mjs uses this information to populate the
 * genre dropdown on the MovieScope homepage.
 */
export function getGenres() {
  return fetchFromTMDB("/genre/movie/list");
}

/*
 * Movie Details
 *
 * When a visitor selects "View Details", MovieScope
 * passes the selected movie's TMDB ID to this function.
 *
 * This allows the details page to retrieve information
 * about the exact movie the visitor selected.
 *
 * The response also provides the IMDb ID used to
 * connect the selected movie to the OMDb API.
 */
export function getMovieDetails(movieId) {
  return fetchFromTMDB(`/movie/${movieId}`);
}

/*
 * Cast Information
 *
 * I retrieve credits separately from the movie details
 * because MovieScope displays the main cast members
 * and their characters in a dedicated section.
 */
export function getMovieCredits(movieId) {
  return fetchFromTMDB(`/movie/${movieId}/credits`);
}

/*
 * Movie Trailers
 *
 * I use TMDB's video information to find available
 * trailers for the selected movie.
 *
 * moviedetails.mjs uses the returned video information
 * to display an embedded YouTube trailer when available.
 */
export function getMovieVideos(movieId) {
  return fetchFromTMDB(`/movie/${movieId}/videos`);
}