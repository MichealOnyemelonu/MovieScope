import { getGenres } from "./api.mjs";
import { renderMovieList } from "./movieList.mjs";


let currentMovies = [];

export function setMoviesForFiltering(movies) {
  currentMovies = movies;
}

export async function setupGenreFilter() {
  const genreFilter =
    document.querySelector("#genre-filter");

  if (!genreFilter) {
    return;
  }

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

  genreFilter.addEventListener("change", () => {
    const genreId = Number(genreFilter.value);

    if (!genreId) {
      renderMovieList(currentMovies);
      return;
    }

    const filteredMovies = currentMovies.filter((movie) =>
      movie.genre_ids.includes(genreId)
    );

    renderMovieList(filteredMovies);
  });
}
