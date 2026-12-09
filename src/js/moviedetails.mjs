import { loadHeaderFooter } from "./utils.mjs";

import { getMovieDetails, getMovieCredits, getMovieVideos } from "./api.mjs";

import { getOMDbMovie } from "./omdb.mjs";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

loadHeaderFooter();

const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");

function displayMovieDetails(movie) {
  const container = document.querySelector("#movie-details");

  const poster = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : "/images/no-poster.svg";

  const genres = movie.genres.map((genre) => genre.name).join(", ");

  const rating = movie.vote_average.toFixed(1);

  const posterElement = poster
    ? `<img src="${poster}" alt="" class="details-poster" />`
    : `<div class="poster-placeholder">Poster unavailable</div>`;

  container.innerHTML = `
    <div class="movie-details-layout">
      ${posterElement}

      <div class="details-info">
        <h2 id="details-title"></h2>

        <p id="details-tagline"></p>

        <p><strong>Release Date:</strong>
          ${movie.release_date || "N/A"}
        </p>

        <p><strong>Genres:</strong> ${genres || "N/A"}</p>

        <p><strong>Runtime:</strong>
          ${movie.runtime ? `${movie.runtime} minutes` : "N/A"}
        </p>

        <div class="movie-ratings">

        <h2>Movie Ratings</h2>
        
        <p><strong>TMDB:</strong> ⭐ ${rating}/10</p>
        
        <p>
        <strong>IMDb:</strong>
        <span id="imdb-rating">Loading...</span>
        </p>
        
        <p>
        <strong>Rotten Tomatoes:</strong>
        <span id="rotten-tomatoes-rating">Loading...</span>
        </p>
        
      </div>
      
      <p>
        <strong>Popularity:</strong>
        ${movie.popularity.toFixed(1)}
      </p>

        <h2>Overview</h2>

        <p id="details-overview"></p>
      </div>
    </div>
  `;

  document.querySelector("#details-title").textContent = movie.title;
  document.querySelector("#details-tagline").textContent = movie.tagline || "";
  document.querySelector("#details-overview").textContent =
    movie.overview || "No description available.";

  document.title = `${movie.title} | MovieScope`;
}

function displayOMDbRatings(omdbMovie) {
  const imdbRating = document.querySelector("#imdb-rating");

  const rottenTomatoesRating = document.querySelector(
    "#rotten-tomatoes-rating",
  );

  if (!imdbRating || !rottenTomatoesRating) {
    return;
  }

  imdbRating.textContent =
    omdbMovie.imdbRating && omdbMovie.imdbRating !== "N/A"
      ? `${omdbMovie.imdbRating}/10`
      : "N/A";

  const rottenTomatoes = omdbMovie.Ratings?.find(
    (rating) => rating.Source === "Rotten Tomatoes",
  );

  rottenTomatoesRating.textContent = rottenTomatoes?.Value || "N/A";
}

function displayMovieCast(cast) {
  const container = document.querySelector("#movie-cast");

  const topCast = cast.slice(0, 8);

  if (topCast.length === 0) {
    container.textContent = "Cast information is unavailable.";
    return;
  }

  container.replaceChildren();

  topCast.forEach((person) => {
    const card = document.createElement("article");
    card.className = "cast-card";

    if (person.profile_path) {
      const image = document.createElement("img");

      image.src = `${IMAGE_BASE_URL}${person.profile_path}`;
      image.alt = "";
      image.loading = "lazy";

      card.appendChild(image);
    }

    const name = document.createElement("h3");
    name.textContent = person.name;

    const character = document.createElement("p");
    character.textContent = person.character || "Character unavailable";

    card.append(name, character);
    container.appendChild(card);
  });
}

function displayMovieTrailer(videos) {
  const container = document.querySelector("#movie-trailer");

  if (!container) return;

  const trailer =
    videos.find(
      (video) =>
        video.site === "YouTube" &&
        video.type === "Trailer" &&
        video.official === true,
    ) ||
    videos.find(
      (video) => video.site === "YouTube" && video.type === "Trailer",
    );

  if (!trailer) {
    container.textContent = "No trailer available for this movie.";
    return;
  }

  const iframe = document.createElement("iframe");

  iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(trailer.key)}`;

  iframe.title = trailer.name || "Movie trailer";

  iframe.loading = "lazy";

  iframe.allow =
    "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share";

  iframe.allowFullscreen = true;

  container.replaceChildren(iframe);
}

async function loadMovieDetails() {
  const message = document.querySelector("#details-message");

  if (!movieId || !/^\d+$/.test(movieId)) {
    message.textContent = "Invalid movie ID.";
    return;
  }

  try {
    const movie = await getMovieDetails(movieId);

    displayMovieDetails(movie);

    message.textContent = "";

    try {
      const videoData = await getMovieVideos(movieId);

      displayMovieTrailer(videoData.results || []);
    } catch (error) {
      console.error("Unable to load trailer:", error);

      const container = document.querySelector("#movie-trailer");

      if (container) {
        container.textContent = "Trailer is currently unavailable.";
      }
    }

    if (movie.imdb_id) {
      try {
        const omdbMovie = await getOMDbMovie(movie.imdb_id);

        if (omdbMovie) {
          displayOMDbRatings(omdbMovie);
        }
      } catch (error) {
        console.error("Unable to load OMDb ratings:", error);

        displayOMDbRatings({
          imdbRating: "N/A",
          Ratings: [],
        });
      }
    } else {
      displayOMDbRatings({
        imdbRating: "N/A",
        Ratings: [],
      });
    }

    try {
      const credits = await getMovieCredits(movieId);

      displayMovieCast(credits.cast || []);
    } catch (error) {
      console.error("Unable to load cast:", error);

      document.querySelector("#movie-cast").textContent =
        "Cast information is currently unavailable.";
    }
  } catch (error) {
    console.error("Unable to load movie details:", error);

    message.textContent = "Unable to load movie details. Please try again.";
  }
}

loadMovieDetails();
