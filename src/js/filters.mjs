/*
 * MovieScope - Movie Filtering and Sorting
 *
 * I use this module to manage genre filtering and sorting
 * for both trending movies and search results.
 */

import { getGenres } from "./api.mjs";
import { renderMovieList } from "./movieList.mjs";

let currentMovies = [];

// Keep the latest movie results available for filtering and sorting.
export function setMoviesForFiltering(movies) {
  currentMovies = movies;
  applyFiltersAndSorting();
}

function applyFiltersAndSorting() {
  const genreFilter = document.querySelector("#genre-filter");
  const sortFilter = document.querySelector("#sort-filter");

  const genreId = Number(genreFilter?.value);
  const sortBy = sortFilter?.value || "popularity";

  // Copy the movie list so sorting doesn't change the original results.
  let movies = [...currentMovies];

  // Narrow the current results to the selected genre.
  if (genreId) {
    movies = movies.filter((movie) => movie.genre_ids?.includes(genreId));
  }

  // Let users organize movies by rating, popularity, title, or release date.
  switch (sortBy) {
    case "rating":
      movies.sort((a, b) => b.vote_average - a.vote_average);
      break;

    case "popularity":
      movies.sort((a, b) => b.popularity - a.popularity);
      break;

    case "title":
      movies.sort((a, b) => a.title.localeCompare(b.title));
      break;

    case "date":
      movies.sort((a, b) =>
        (b.release_date || "").localeCompare(a.release_date || ""),
      );
      break;
  }

  renderMovieList(movies);
}

export async function setupGenreFilter() {
  const genreFilter = document.querySelector("#genre-filter");
  const sortFilter = document.querySelector("#sort-filter");

  if (!genreFilter || !sortFilter) return;

  try {
    const data = await getGenres();

    // Populate the dropdown from TMDB instead of hardcoding genres.
    data.genres.forEach((genre) => {
      const option = document.createElement("option");

      option.value = genre.id;
      option.textContent = genre.name;

      genreFilter.appendChild(option);
    });
  } catch (error) {
    console.error("Unable to load genres:", error);
  }

  // Reapply both controls whenever the user changes either selection.
  genreFilter.addEventListener("change", applyFiltersAndSorting);
  sortFilter.addEventListener("change", applyFiltersAndSorting);
}