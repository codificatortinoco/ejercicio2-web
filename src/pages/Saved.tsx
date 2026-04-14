import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export const Saved = () => {
  const { favorites, watchLater, removeFromFavorites, removeFromWatchLater } =
    useContext(UserContext);

  const isEmpty = favorites.length === 0 && watchLater.length === 0;

  if (isEmpty) {
    return (
      <div>
        <h1>Guardadas</h1>
        <p>No has agregado películas aún.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Guardadas</h1>

      <section>
        <h2>Favoritas</h2>
        {favorites.length === 0 ? (
          <p>No has agregado películas aún.</p>
        ) : (
          <ul>
            {favorites.map((movie) => (
              <li key={movie.id}>
                <span>
                  {movie.titulo} ({movie.anio})
                </span>
                <button
                  type="button"
                  onClick={() => removeFromFavorites(movie.id)}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2>Ver más tarde</h2>
        {watchLater.length === 0 ? (
          <p>No has agregado películas aún.</p>
        ) : (
          <ul>
            {watchLater.map((movie) => (
              <li key={movie.id}>
                <span>
                  {movie.titulo} ({movie.anio})
                </span>
                <button
                  type="button"
                  onClick={() => removeFromWatchLater(movie.id)}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};
