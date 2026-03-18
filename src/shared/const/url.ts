import { isProduction } from './is-production';

export const HTTP_PREFIX = isProduction ? 'https://' : 'http://';

export const DOMAIN_NAME = process.env.NEXT_PUBLIC_DOMAIN_NAME;

export const SITE_URL = HTTP_PREFIX + DOMAIN_NAME;
