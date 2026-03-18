export type HTTPMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

type ApiSuccess<T> = {
  data: T;
  message?: string;
};

type ApiError = {
  error: string;
};

export type ApiResponse<T = null> = ApiSuccess<T> | ApiError;
