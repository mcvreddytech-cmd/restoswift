import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import ts from 'typescript-eslint';

export default ts.config(
  { ignores: ['dist/', '.astro/', 'legacy/', 'node_modules/'] },
  js.configs.recommended,
  ...ts.configs.recommended,
  ...astro.configs.recommended,
);
