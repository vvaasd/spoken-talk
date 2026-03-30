import { SITE_URL } from '../../const';
import { SITE_NAME } from './site-name';

type JsonLdValue =
  | string
  | number
  | boolean
  | null
  | JsonLdValue[]
  | { [key: string]: JsonLdValue };

type JsonLdObject = {
  '@context': string;
  '@type': string;
  [key: string]: JsonLdValue;
};

type JsonLdProps = {
  data: JsonLdObject | JsonLdObject[];
};

export const JsonLd = ({ data }: JsonLdProps) => {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
};

const ALTERNATE_NAME = ['Спокен Ток', 'SpokenTalk', 'Spoken Talk'];

export const globalJsonLd: JsonLdObject[] = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    alternateName: ALTERNATE_NAME,
    url: SITE_URL,
    description:
      'Платформа для анализа и развития ораторских навыков. Загрузите аудио, найдите слова-паразиты и тренируйте речь с помощью ИИ.',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: ALTERNATE_NAME,
    inLanguage: 'ru-RU',
    description:
      'Платформа для анализа и развития ораторских навыков. Загрузите аудио, найдите слова-паразиты и тренируйте речь с помощью ИИ.',
  },
];
