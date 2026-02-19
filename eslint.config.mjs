import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
];

const prettierConfig = [...compat.extends('plugin:prettier/recommended')];

const tailwindConfig = [...compat.extends('plugin:tailwindcss/recommended')];

// Bloquea js, jsx
const blockJsFiles = [
  {
    files: ['**/*.js', '**/*.jsx'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'Program',
          message:
            'Error:No se permiten archivos JavaScript. Usa .ts o .tsx únicamente.',
        },
      ],
    },
  },
];

const config = [
  ...eslintConfig,
  ...prettierConfig,
  ...tailwindConfig,
  ...blockJsFiles,
];

export default config;
