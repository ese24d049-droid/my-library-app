import { useCallback, useEffect, useMemo, useState } from 'react';
import {
    fetchBooksFromServer,
    loadBooksFromCache,
    saveBooksToCache,
} from '../services/bookService';
import { Book, DataSource, SortMode } from '../types/book';

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [source, setSource] = useState<DataSource>('NONE');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('Бүгд');
  const [sortMode, setSortMode] = useState<SortMode>('TITLE_ASC');

  const loadBooks = useCallback(async (isPullRefresh = false) => {
    if (isPullRefresh) setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      const serverData = await fetchBooksFromServer();
      setBooks(serverData);
      setSource('SERVER');
      await saveBooksToCache(serverData);
    } catch (err: any) {
      const cachedData = await loadBooksFromCache();
      if (cachedData) {
        setBooks(cachedData);
        setSource('CACHE');
        setError('Сервертэй холбогдож чадсангүй. Кэшийн өгөгдөл харуулж байна.');
      } else {
        setBooks([]);
        setSource('NONE');
        setError(err?.message || 'Өгөгдөл татахад алдаа гарлаа.');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(books.map((b) => b.category)));
    return ['Бүгд', ...unique];
  }, [books]);

  const stats = useMemo(() => {
    const total = books.length;
    const available = books.filter((b) => b.available).length;
    return { total, available, unavailable: total - available };
  }, [books]);

  const filteredBooks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = books.filter((book) => {
      const matchesTitle = book.title.toLowerCase().includes(query);
      const matchesAvailable = onlyAvailable ? book.available : true;
      const matchesCategory =
        selectedCategory === 'Бүгд' || book.category === selectedCategory;
      return matchesTitle && matchesAvailable && matchesCategory;
    });

    return [...filtered].sort((a, b) => {
      if (sortMode === 'TITLE_ASC') return a.title.localeCompare(b.title);
      if (sortMode === 'TITLE_DESC') return b.title.localeCompare(a.title);
      return Number(b.available) - Number(a.available);
    });
  }, [books, searchQuery, onlyAvailable, selectedCategory, sortMode]);

  const resetFilters = () => {
    setSearchQuery('');
    setOnlyAvailable(false);
    setSelectedCategory('Бүгд');
    setSortMode('TITLE_ASC');
  };

  return {
    books,
    filteredBooks,
    categories,
    stats,
    source,
    loading,
    refreshing,
    error,
    searchQuery,
    setSearchQuery,
    onlyAvailable,
    setOnlyAvailable,
    selectedCategory,
    setSelectedCategory,
    sortMode,
    setSortMode,
    reload: () => loadBooks(false),
    pullRefresh: () => loadBooks(true),
    resetFilters,
  };
}