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

    // Validate the search query.
    if (query.length < 2) {
      message.textContent = "Please enter at least 2 characters.";
      return;
    }

    message.textContent = "Searching...";

    try {
      const data = await searchMovies(query);

      title.textContent = `Search Results for "${query}"`;

      if (data.results.length === 0) {
        setMoviesForFiltering([]);

        message.textContent = `No movies found for "${query}".`;

        return;
      }

      setMoviesForFiltering(data.results);

      message.textContent = "";
    } catch (error) {
      console.error("Movie search failed:", error);

      message.textContent = "We couldn't search for movies. Please try again.";
    }
  });
}
