import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FlatCompat } from '@eslint/eslintrc';
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';
import checkFile from 'eslint-plugin-check-file';
import sonarjs from 'eslint-plugin-sonarjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  ...compat.extends('plugin:@conarti/feature-sliced/recommended'),
  sonarjs.configs.recommended,

  {
    plugins: {
      'check-file': checkFile,
    },
    rules: {
      'sonarjs/cognitive-complexity': ['warn', 20],
      'sonarjs/no-duplicate-string': 'warn',

      // kebab-case files rule
      'check-file/filename-naming-convention': [
        'error',
        {
          '**/*.{ts,tsx,js,jsx}': 'KEBAB_CASE',
        },
        {
          // allow files like auth-form.types.ts, button.const.ts
          ignoreMiddleExtensions: true,
        },
      ],

      // kebab-case folders rule
      'check-file/folder-naming-convention': [
        'error',
        {
          // src only
          'src/**/': 'KEBAB_CASE',
        },
      ],
    },
  },

  // off fsd rules for next.js app folder
  {
    files: ['app/**/*'],
    rules: {
      '@conarti/feature-sliced/layers-slices': 'off',
      '@conarti/feature-sliced/absolute-relative': 'off',
      '@conarti/feature-sliced/public-api': 'off',
    },
  },

  globalIgnores([
    'src/shared/ui/kit/wave-cn/**',
    'node_modules/**',
    'plop-templates/**',
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
]);

export default eslintConfig;
