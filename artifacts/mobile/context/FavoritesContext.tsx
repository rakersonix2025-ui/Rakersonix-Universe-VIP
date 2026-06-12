import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type FavoritesState = {
  planets: string[];
  factions: string[];
  ships: string[];
  lore: string[];
};

type FavoritesContextType = {
  favorites: FavoritesState;
  toggle: (type: keyof FavoritesState, id: string) => void;
  isFavorite: (type: keyof FavoritesState, id: string) => boolean;
  totalFavorites: number;
};

const STORAGE_KEY = "@rakersonix_favorites";

const defaultState: FavoritesState = {
  planets: [],
  factions: [],
  ships: [],
  lore: [],
};

const FavoritesContext = createContext<FavoritesContextType>({
  favorites: defaultState,
  toggle: () => {},
  isFavorite: () => false,
  totalFavorites: 0,
});

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<FavoritesState>(defaultState);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
      if (raw) {
        try {
          setFavorites(JSON.parse(raw));
        } catch {}
      }
    });
  }, []);

  const persist = useCallback((next: FavoritesState) => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const toggle = useCallback(
    (type: keyof FavoritesState, id: string) => {
      setFavorites((prev) => {
        const list = prev[type];
        const next = {
          ...prev,
          [type]: list.includes(id)
            ? list.filter((x) => x !== id)
            : [...list, id],
        };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const isFavorite = useCallback(
    (type: keyof FavoritesState, id: string) => favorites[type].includes(id),
    [favorites]
  );

  const totalFavorites =
    favorites.planets.length +
    favorites.factions.length +
    favorites.ships.length +
    favorites.lore.length;

  return (
    <FavoritesContext.Provider
      value={{ favorites, toggle, isFavorite, totalFavorites }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
