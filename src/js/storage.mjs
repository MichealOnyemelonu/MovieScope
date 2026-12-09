/*
 * MovieScope - Local Storage
 *
 * I use this module to keep watchlist storage separate from
 * the movie cards and watchlist page. This allows MovieScope
 * to remember saved movies even after the browser is refreshed.
 */

const WATCHLIST_KEY = "moviescope-watchlist";

// Retrieve saved movies and return an empty list if nothing is stored.
export function getWatchlist() {
  try {
    const storedMovies = localStorage.getItem(WATCHLIST_KEY);

    if (!storedMovies) {
      return [];
    }

    const movies = JSON.parse(storedMovies);

    // Check that the saved data is an array before using it.
    return Array.isArray(movies) ? movies : [];
  } catch (error) {
    console.error("Unable to read watchlist:", error);
    return [];
  }
}

// Save the updated watchlist and report whether storage succeeded.
export function saveWatchlist(movies) {
  try {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(movies));

    return true;
  } catch (error) {
    console.error("Unable to save watchlist:", error);
    return false;
  }
}