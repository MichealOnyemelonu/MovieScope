/*
 * MovieScope - Movie Search
 *
 * I use this module to handle movie searches, validate user input,
 * and display search results or feedback when no movies are found.
 */

import { searchMovies } from "./api.mjs";
import { setMoviesForFiltering } from "./filters.mjs";

export function setupSearch() {
  const form = document.querySelector("#movie-search");
  const input = document.querySelector("#search-input");
  const title = document.querySelector("#movie-section-title");
  const message = document.querySelector("#movie-message");

  if (!form || !input || !title || !message) {
    return;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const query = input.value.trim();

    // I trim the search input and require at least two characters
    // to avoid sending empty or unnecessary requests to TMDB.
    if (query.length < 2) {
      message.textContent = "Please enter at least 2 characters.";
      return;
    }

    message.textContent = "Searching...";

    try {
      const data = await searchMovies(query);

      title.textContent = `Search Results for "${query}"`;

      // Clear previous movie cards when TMDB finds no matching titles.
      if (data.results.length === 0) {
        setMoviesForFiltering([]);

        message.textContent = `No movies found for "${query}".`;

        return;
      }

      // Reuse the filtering and sorting logic for search results.
      setMoviesForFiltering(data.results);

      message.textContent = "";
    } catch (error) {
      console.error("Movie search failed:", error);

      // Give users a clear message if the API request fails.
      message.textContent =
        "We couldn't search for movies. Please try again.";
    }
  });
}