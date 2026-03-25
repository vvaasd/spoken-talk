import { isBrowser } from './is-browser';

type StorageServiceOptions = {
  /** Storage object to use (e.g., localStorage or sessionStorage) */
  storage?: Storage;
};

/**
 * A utility service for safely interacting with Web Storage APIs
 * (localStorage or sessionStorage) in a browser environment.
 * Automatically checks for SSR (server-side rendering) to avoid runtime errors.
 */
export const storageService = {
  /**
   * Retrieves and parses a value from storage.
   * @template T The expected type of the stored value.
   * @param {string} key The storage key to retrieve.
   * @param {StorageServiceOptions} [options] Optional storage configuration. Defaults to localStorage.
   * @returns {T | null} The parsed value from storage, or null if not found or in SSR.
   */
  get<T>(key: string, options: StorageServiceOptions = {}): T | null {
    try {
      if (!isBrowser()) return null;
      const storage = options.storage ?? window.localStorage;
      const item = storage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('storageService get error:', error);
      return null;
    }
  },

  /**
   * Serializes and stores a value in storage.
   * @template T The type of the value to store.
   * @param {string} key The storage key to set.
   * @param {T} value The value to store.
   * @param {StorageServiceOptions} [options] Optional storage configuration. Defaults to localStorage.
   */
  set<T>(key: string, value: T, options: StorageServiceOptions = {}): void {
    try {
      if (!isBrowser()) return;
      const storage = options.storage ?? window.localStorage;
      storage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('storageService set error:', error);
    }
  },

  /**
   * Removes a value from storage.
   * @param {string} key The storage key to remove.
   * @param {StorageServiceOptions} [options] Optional storage configuration. Defaults to localStorage.
   */
  remove(key: string, options: StorageServiceOptions = {}): void {
    try {
      if (!isBrowser()) return;
      const storage = options.storage ?? window.localStorage;
      storage.removeItem(key);
    } catch (error) {
      console.error('storageService remove error:', error);
    }
  },
};
