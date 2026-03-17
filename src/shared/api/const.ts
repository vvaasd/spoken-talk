import { isProduction } from '../const';
import { joinPaths } from '../lib/utils';

export const METHODS = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  PATCH: 'PATCH',
  DELETE: 'DELETE',
} as const;

export type Method = keyof typeof METHODS;

const HTTP_PREFIX = isProduction ? 'https://' : 'http://';
const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export const API_PREFIX = 'api';
export const API_VERSION = 'v1';

const BASE_API_SEGMENT = joinPaths(SERVER_URL, API_PREFIX, API_VERSION);

export const BASE_API_URL = HTTP_PREFIX + BASE_API_SEGMENT;

export const API_PATH_BASE_SEGMENTS = {
  AUTH: 'auth',
  USER: 'user',
} as const;

export const API_PATHS = {
  AUTH: {
    LOGIN: joinPaths(API_PATH_BASE_SEGMENTS.AUTH, 'login'),
    REGISTER: joinPaths(API_PATH_BASE_SEGMENTS.AUTH, 'register'),
    LOGOUT: joinPaths(API_PATH_BASE_SEGMENTS.AUTH, 'logout'),
    REFRESH: joinPaths(API_PATH_BASE_SEGMENTS.AUTH, 'refresh'),
  },
  USER: { ME: joinPaths(API_PATH_BASE_SEGMENTS.USER, 'me') },
} as const;
