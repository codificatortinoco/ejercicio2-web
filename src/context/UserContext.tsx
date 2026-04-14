import { createContext, useState } from "react";
import type { ReactNode } from "react";
import type { Movie } from "../types/UserTypes";

type UserContextType = {
  favorites: Movie[];
  watchLater: Movie[];
  addToFavorites: (movie: Movie) => void;
  addToWatchLater: (movie: Movie) => void;
  removeFromFavorites: (movieId: number) => void;
  removeFromWatchLater: (movieId: number) => void;
};

const defaultUserContext: UserContextType = {
  favorites: [],
  watchLater: [],
  addToFavorites: () => undefined,
  addToWatchLater: () => undefined,
  removeFromFavorites: () => undefined,
  removeFromWatchLater: () => undefined,
};

export const UserContext = createContext<UserContextType>(defaultUserContext);

const addUniqueById = (list: Movie[], movie: Movie) => {
  if (list.some((m) => m.id === movie.id)) return list;
  return [...list, movie];
};

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [watchLater, setWatchLater] = useState<Movie[]>([]);

  const addToFavorites = (movie: Movie) => {
    setFavorites((current) => addUniqueById(current, movie));
  };

  const addToWatchLater = (movie: Movie) => {
    setWatchLater((current) => addUniqueById(current, movie));
  };

  const removeFromFavorites = (movieId: number) => {
    setFavorites((current) => current.filter((m) => m.id !== movieId));
  };

  const removeFromWatchLater = (movieId: number) => {
    setWatchLater((current) => current.filter((m) => m.id !== movieId));
  };

  return (
    <UserContext.Provider
      value={{
        favorites,
        watchLater,
        addToFavorites,
        addToWatchLater,
        removeFromFavorites,
        removeFromWatchLater,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
