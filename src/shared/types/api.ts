export type ApiSuccess<T> = {
  data: T;
  message?: string;
};

export type ApiError = {
  error: string;
};

export type ApiResponse<T = null> = ApiSuccess<T> | ApiError;
