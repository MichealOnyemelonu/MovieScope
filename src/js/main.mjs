/*
 * MovieScope - Homepage Initialization
 *
 * I use this module to bring together the homepage features:
 * shared navigation, trending movies, search, and genre filtering.
 */

import { loadHeaderFooter, showLoading, hideLoading } from "./utils.mjs";
import { getTrendingMovies } from "./api.mjs";
import { setupSearch } from "./search.mjs";
import { setupGenreFilter, setMoviesForFiltering } from "./filters.mjs";

// Load the shared header and footer used across MovieScope.
loadHeaderFooter();

async function loadTrendingMovies() {
  const message = document.querySelector("#movie-message");

  // Show a loading indicator while MovieScope retrieves trending movies.
  showLoading("#movie-list", "Loading trending movies...");

  try {
    const data = await getTrendingMovies();

    // Pass the results through the same filtering and sorting
    // logic used for movie searches.
    setMoviesForFiltering(data.results);

    message.textContent = "";
  } catch (error) {
    console.error("Unable to load trending movies:", error);

    // Clear the loading indicator and inform users if TMDB fails.
    hideLoading("#movie-list");

    message.textContent =
      "Unable to load trending movies. Please try again.";
  }
}

// Initialize the homepage controls before loading trending movies.
setupGenreFilter();
setupSearch();
loadTrendingMovies();