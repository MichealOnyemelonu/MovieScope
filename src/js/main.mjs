import { loadHeaderFooter } from "./utils.mjs";
import { getTrendingMovies } from "./api.mjs";
import { renderMovieList } from "./movieList.mjs";
import {
  setupGenreFilter,
  setMoviesForFiltering,
} from "./filters.mjs";

loadHeaderFooter();

console.log("MovieScope main.mjs is running");

async function loadTrendingMovies() {
  const message = document.querySelector("#movie-message");

  try {
    message.textContent = "Loading movies...";

    const data = await getTrendingMovies();

    console.log("Trending movies:", data.results);

    setMoviesForFiltering(data.results);
    renderMovieList(data.results);

    message.textContent = "";
  } catch (error) {
    console.error(
      "Unable to load trending movies:",
      error
    );

    message.textContent =
      "Unable to load trending movies. Please try again.";
  }
}


setupGenreFilter();
loadTrendingMovies();