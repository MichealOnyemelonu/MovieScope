import {
  getWatchlist,
  saveWatchlist,
} from "./storage.mjs";

export function isMovieInWatchlist(movieId) {
  const watchlist = getWatchlist();

  return watchlist.some(
    (movie) => Number(movie.id) === Number(movieId)
  );
}

export function addToWatchlist(movie) {
  if (!movie || !Number.isInteger(Number(movie.id)) || Number(movie.id) <= 0) {
    return false;
  }

  const watchlist = getWatchlist();

  const alreadySaved = watchlist.some(
    (savedMovie) => Number(savedMovie.id) === Number(movie.id)
  );

  if (alreadySaved) {
    return false;
  }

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