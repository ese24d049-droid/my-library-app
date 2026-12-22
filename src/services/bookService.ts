import AsyncStorage from '@react-native-async-storage/async-storage';
import { Book } from '../types/book';

export const API_URL = 'http://192.168.151.24:3001/books';
const CACHE_KEY = 'library_books_cache_v1';

export async function fetchBooksFromServer(): Promise<Book[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Серверийн алдаа: HTTP ${response.status}`);
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error('Серверээс ирсэн өгөгдөл буруу бүтэцтэй байна.');
  }

  return data;
}

export async function saveBooksToCache(books: Book[]): Promise<void> {
  try {
    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(books));
  } catch (err) {
    console.warn('Кэш хадгалахад алдаа гарлаа:', err);
  }
}

export async function loadBooksFromCache(): Promise<Book[] | null> {
  try {
    const raw = await AsyncStorage.getItem(CACHE_KEY);
    if (!raw) return null;

    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return null;

    return data;
  } catch {
    return null;
  }
}