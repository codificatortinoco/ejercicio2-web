import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import moviesData from "../services/Movies.json";
import type { Movie } from "../types/UserTypes";

type MoviesJson = {
  peliculas: Movie[];
};

const { peliculas } = moviesData as MoviesJson;

export const Catalogue = () => {
  const { favorites, watchLater, addToFavorites, addToWatchLater } =
    useContext(UserContext);

  const isInFavorites = (movieId: number) =>
    favorites.some((m) => m.id === movieId);
  const isInWatchLater = (movieId: number) =>
    watchLater.some((m) => m.id === movieId);

  return (
    <div>
      <h1>Catálogo</h1>
      <ul>
        {peliculas.map((movie) => (
          <li key={movie.id}>
            <div>
              <strong>{movie.titulo}</strong> — {movie.genero} ({movie.anio})
            </div>
            <div>
              <button
                type="button"
                onClick={() => addToFavorites(movie)}
                disabled={isInFavorites(movie.id)}
              >
                Agregar a favoritos
              </button>
              <button
                type="button"
                onClick={() => addToWatchLater(movie)}
                disabled={isInWatchLater(movie.id)}
              >
                Ver más tarde
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
