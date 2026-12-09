/*
 * MovieScope - Watchlist Management
 *
 * I built this module to let users save movies they want to watch
 * later and manage their list without creating an account.
 * The saved movies are kept in localStorage.
 */

import { getWatchlist, saveWatchlist } from "./storage.mjs";
import { loadHeaderFooter } from "./utils.mjs";

// Check saved movie IDs to identify movies already in the watchlist.
export function isMovieInWatchlist(movieId) {
  const watchlist = getWatchlist();

  return watchlist.some((movie) => Number(movie.id) === Number(movieId));
}

export function addToWatchlist(movie) {
  // Make sure the movie has a valid ID before saving it.
  if (!movie || !Number.isInteger(Number(movie.id)) || Number(movie.id) <= 0) {
    return false;
  }

  const watchlist = getWatchlist();

  // I compare TMDB IDs rather than titles to prevent duplicate entries.
  const alreadySaved = watchlist.some(
    (savedMovie) => Number(savedMovie.id) === Number(movie.id),
  );

  if (alreadySaved) {
    return false;
  }

  // Save only the movie information needed to display watchlist cards.
  const movieToSave = {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    release_date: movie.release_date,
    vote_average: movie.vote_average,
  };

  const updatedWatchlist = [...watchlist, movieToSave];

  return saveWatchlist(updatedWatchlist);
}

/*
 * Display saved movies using the same card styling as the homepage.
 * I also show an empty-state message when nothing has been saved.
 */
export function displayWatchlist() {
  const container = document.querySelector("#watchlist-movies");
  const message = document.querySelector("#watchlist-message");

  if (!container || !message) return;

  const movies = getWatchlist();

  container.replaceChildren();

  if (movies.length === 0) {
    message.textContent =
      "Your watchlist is empty. Discover movies and save them for later.";
    return;
  }

  message.textContent = "";

  movies.forEach((movie) => {
    const card = document.createElement("article");
    card.className = "movie-card";

    const poster = document.createElement("img");

    poster.className = "movie-poster";
    poster.alt = `Poster for ${movie.title}`;
    poster.loading = "lazy";

    poster.src = movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : "/images/no-poster.svg";

    const info = document.createElement("div");
    info.className = "movie-info";

    const title = document.createElement("h2");
    title.className = "movie-title";
    title.textContent = movie.title;

    const detailsLink = document.createElement("a");
    detailsLink.className = "details-button";
    detailsLink.href = `/movie-details.html?id=${movie.id}`;
    detailsLink.textContent = "View Details";

    const removeButton = document.createElement("button");

    removeButton.type = "button";
    removeButton.className = "remove-watchlist-button";
    removeButton.textContent = "Remove";
    removeButton.dataset.movieId = movie.id;

    info.append(title, detailsLink, removeButton);
    card.append(poster, info);

    container.appendChild(card);
  });
}

// Remove a movie by its TMDB ID and save the updated list.
export function removeFromWatchlist(movieId) {
  const watchlist = getWatchlist();

  const updatedWatchlist = watchlist.filter(
    (movie) => Number(movie.id) !== Number(movieId),
  );

  if (updatedWatchlist.length === watchlist.length) {
    return false;
  }

  return saveWatchlist(updatedWatchlist);
}

/*
 * I use one click listener for the watchlist container
 * because the movie cards are generated dynamically.
 */
function setupWatchlistRemoval() {
  const container = document.querySelector("#watchlist-movies");

  if (!container) return;

  container.addEventListener("click", (event) => {
    const button = event.target.closest(".remove-watchlist-button");

    if (!button) return;

    const movieId = Number(button.dataset.movieId);

    const removed = removeFromWatchlist(movieId);

    if (removed) {
      displayWatchlist();
    }
  });
}

// Initialize the watchlist interface only on the watchlist page.
if (document.querySelector("#watchlist-movies")) {
  loadHeaderFooter();

  displayWatchlist();
  setupWatchlistRemoval();
}