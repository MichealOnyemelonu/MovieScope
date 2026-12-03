import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  root: "src",
  base: "/",
  
  
  build: {
    outDir: "../dist",
    emptyOutDir: true,

    rollupOptions: {
      input: {
        main: resolve("src/index.html"),
        movieDetails: resolve("src/movie-details.html"),
        watchlist: resolve("src/watchlist.html"),
      }
    }
  },
});