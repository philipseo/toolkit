import base from '@philipseo/js-config/oxlint/base';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [base],
  ignorePatterns: ['dist/**', 'build/**', 'coverage/**', '.pnpm-store/**'],
});
