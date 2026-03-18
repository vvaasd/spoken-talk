import { joinPaths } from '../lib/utils';
import { ApiResponse, type HTTPMethod } from '../types';
import { API_ENDPOINTS, API_URL } from './const';

// prevent multiple refreshing
let isRefreshing = false;
let failedQueue: Array<(err?: Error) => void> = [];

const processQueue = (error?: Error) => {
  failedQueue.forEach((callback) => callback(error));
  failedQueue = [];
};

export const apiClient = async <T>(
  endpoint: string,
  options: RequestInit & { method: HTTPMethod }
): Promise<T> => {
  const url = joinPaths(API_URL, endpoint);

  const targetFetch = async () =>
    fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

  let response = await targetFetch();

  // refresh if unauthorized
  if (response.status === 401 && !url.includes(API_ENDPOINTS.AUTH.REFRESH)) {
    if (!isRefreshing) {
      isRefreshing = true;

      try {
        const refreshRes = await fetch(
          joinPaths(API_URL, API_ENDPOINTS.AUTH.REFRESH),
          {
            method: 'POST',
          }
        );

        if (!refreshRes.ok) {
          throw new Error('Refresh failed');
        }

        isRefreshing = false;
        processQueue();

        response = await targetFetch();
      } catch (error) {
        isRefreshing = false;
        processQueue(error as Error);
      }
    } else {
      await new Promise<void>((resolve, reject) => {
        failedQueue.push((err) => {
          if (err) {
            reject(err);
          } else {
            resolve();
          }
        });
      });

      response = await targetFetch();
    }
  }

  const result = (await response.json()) as ApiResponse<T>;

  const hasError = 'error' in result;
  if (!response.ok || hasError) {
    throw new Error(hasError ? result.error : 'Ошибка при входе');
  }

  return result.data;
};
