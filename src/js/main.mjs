import { loadHeaderFooter, showLoading, hideLoading } from "./utils.mjs";
import { getTrendingMovies } from "./api.mjs";
import { setupSearch } from "./search.mjs";
import {
  setupGenreFilter,
  setMoviesForFiltering,
} from "./filters.mjs";

loadHeaderFooter();

console.log("MovieScope main.mjs is running");

async function loadTrendingMovies() {
  const message = document.querySelector("#movie-message");

  showLoading("#movie-list", "Loading trending movies...");

  try {
    const data = await getTrendingMovies();

    setMoviesForFiltering(data.results);

    message.textContent = "";

  } catch (error) {
    console.error("Unable to load trending movies:", error);

    hideLoading("#movie-list");

    message.textContent =
      "Unable to load trending movies. Please try again.";
  }
}


setupGenreFilter();
setupSearch();
loadTrendingMovies();