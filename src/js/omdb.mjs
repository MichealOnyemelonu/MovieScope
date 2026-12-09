const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY;

const OMDB_BASE_URL = "https://www.omdbapi.com/";

export async function getOMDbMovie(imdbId) {
  if (!imdbId) {
    return null;
  }

  if (!OMDB_API_KEY) {
    throw new Error("OMDb API key is missing.");
  }

  const url = new URL(OMDB_BASE_URL);

  url.searchParams.set("apikey", OMDB_API_KEY);
  url.searchParams.set("i", imdbId);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `OMDb API request failed: ${response.status}`
    );
  }

  const data = await response.json();

  if (data.Response === "False") {
    throw new Error(data.Error || "Movie not found.");
  }

  return data;
}