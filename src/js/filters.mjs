import { getGenres } from "./api.mjs";
import { renderMovieList } from "./movieList.mjs";

let currentMovies = [];

export function setMoviesForFiltering(movies) {
  currentMovies = movies;
  applyFiltersAndSorting();
}

function applyFiltersAndSorting() {
  const genreFilter = document.querySelector("#genre-filter");
  const sortFilter = document.querySelector("#sort-filter");

  const genreId = Number(genreFilter?.value);
  const sortBy = sortFilter?.value || "popularity";

  let movies = [...currentMovies];

  // Filter by genre
  if (genreId) {
    movies = movies.filter((movie) =>
      movie.genre_ids?.includes(genreId)
    );
  }

  // Sort movies
  switch (sortBy) {
    case "rating":
      movies.sort(
        (a, b) => b.vote_average - a.vote_average
      );
      break;

    case "popularity":
      movies.sort(
        (a, b) => b.popularity - a.popularity
      );
      break;

    case "title":
      movies.sort((a, b) =>
        a.title.localeCompare(b.title)
      );
      break;

    case "date":
      movies.sort((a, b) =>
        (b.release_date || "").localeCompare(
          a.release_date || ""
        )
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

    data.genres.forEach((genre) => {
      const option = document.createElement("option");

      option.value = genre.id;
      option.textContent = genre.name;

      genreFilter.appendChild(option);
    });
  } catch (error) {
    console.error("Unable to load genres:", error);
  }

  genreFilter.addEventListener("change", applyFiltersAndSorting);
  sortFilter.addEventListener("change", applyFiltersAndSorting);
}

