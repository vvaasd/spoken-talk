import { Metadata } from 'next';
import { SITE_URL } from '../../const';
import { SITE_NAME } from './site-name';

type SeoProps = {
  title?: string | { default: string; template: string };
  description?: string;
  ogImage?: string;
  noIndex?: boolean;
  path?: string;
};

export const constructMetadata = ({
  title,
  description,
  ogImage,
  noIndex = false,
  path = '/',
}: SeoProps = {}): Metadata => {
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    openGraph: {
      title,
      description,
      images: ogImage ? [{ url: ogImage }] : undefined,
      siteName: SITE_NAME,
      url: path,
      locale: 'ru_RU',
      type: 'website',
    },
    alternates: {
      canonical: path,
    },
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
};
