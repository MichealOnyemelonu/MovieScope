const WATCHLIST_KEY = "moviescope-watchlist";

export function getWatchlist() {
  try {
    const storedMovies = localStorage.getItem(WATCHLIST_KEY);

    if (!storedMovies) {
      return [];
    }

    const movies = JSON.parse(storedMovies);

    return Array.isArray(movies) ? movies : [];
  } catch (error) {
    console.error("Unable to read watchlist:", error);
    return [];
  }
}

export function saveWatchlist(movies) {
  try {
    localStorage.setItem(
      WATCHLIST_KEY,
      JSON.stringify(movies)
    );

    return true;
  } catch (error) {
    console.error("Unable to save watchlist:", error);
    return false;
  }
}