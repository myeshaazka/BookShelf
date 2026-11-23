import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { favoriteApi, getErrorMessage } from '../services/api';

const FavoritesContext = createContext(null);

/**
 * Menyimpan state favorit secara global agar status hati di Home, Explore,
 * Detail, dan halaman Favorit selalu sinkron. Sumber data tetap backend:
 * setiap perubahan dikirim ke REST API dan disimpan di PostgreSQL.
 */
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [pendingIds, setPendingIds] = useState([]);

  const pendingRef = useRef(new Set());
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const refresh = useCallback(async ({ silent = false } = {}) => {
    if (silent) setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      const response = await favoriteApi.getAll();
      if (mounted.current) setFavorites(response.data || []);
    } catch (err) {
      if (mounted.current) setError(err);
    } finally {
      if (mounted.current) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const favoriteIds = useMemo(
    () => new Set(favorites.map((book) => Number(book.id))),
    [favorites]
  );

  const isFavorite = useCallback((bookId) => favoriteIds.has(Number(bookId)), [favoriteIds]);

  const toggleFavorite = useCallback(
    async (book) => {
      const bookId = Number(book?.id);
      if (!bookId) return { success: false, message: 'Buku tidak valid.' };

      if (pendingRef.current.has(bookId)) return { success: false, skipped: true };

      const wasFavorite = favoriteIds.has(bookId);

      pendingRef.current.add(bookId);
      setPendingIds(Array.from(pendingRef.current));

      // Optimistic update: UI langsung berubah, backend menyusul.
      setFavorites((previous) => {
        if (wasFavorite) return previous.filter((item) => Number(item.id) !== bookId);
        return [{ ...book, is_favorite: true }, ...previous];
      });

      try {
        if (wasFavorite) {
          await favoriteApi.remove(bookId);
        } else {
          const response = await favoriteApi.add(bookId);
          if (response?.data) {
            const savedBook = response.data;
            setFavorites((previous) => [
              savedBook,
              ...previous.filter((item) => Number(item.id) !== bookId),
            ]);
          }
        }
        return { success: true };
      } catch (err) {
        // Jika data sudah tidak ada di server, anggap operasi hapus berhasil.
        if (wasFavorite && err?.response?.status === 404) {
          return { success: true };
        }

        // Kembalikan state seperti semula jika request gagal.
        if (mounted.current) {
          setFavorites((previous) => {
            if (wasFavorite) {
              if (previous.some((item) => Number(item.id) === bookId)) return previous;
              return [{ ...book, is_favorite: true }, ...previous];
            }
            return previous.filter((item) => Number(item.id) !== bookId);
          });
        }

        return { success: false, message: getErrorMessage(err) };
      } finally {
        pendingRef.current.delete(bookId);
        if (mounted.current) setPendingIds(Array.from(pendingRef.current));
      }
    },
    [favoriteIds]
  );

  const value = useMemo(
    () => ({
      favorites,
      favoriteIds,
      loading,
      refreshing,
      error,
      pendingIds,
      isFavorite,
      toggleFavorite,
      refresh,
      retry: refresh,
    }),
    [favorites, favoriteIds, loading, refreshing, error, pendingIds, isFavorite, toggleFavorite, refresh]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites harus dipakai di dalam FavoritesProvider');
  }
  return context;
}
