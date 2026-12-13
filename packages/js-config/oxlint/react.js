import { defineConfig } from 'oxlint';

import base from './base.js';

export default defineConfig({
  extends: [base],
  plugins: ['eslint', 'typescript', 'react'],
  rules: {
    'react/error-boundaries': 'error',
    'react/exhaustive-deps': 'warn',
    'react/globals': 'error',
    'react/immutability': 'error',
    'react/incompatible-library': 'warn',
    'react/only-export-components': [
      'error',
      { allowConstantExport: true, allowCompoundComponents: true },
    ],
    'react/preserve-manual-memoization': 'error',
    'react/purity': 'error',
    'react/refs': 'error',
    'react/rules-of-hooks': 'error',
    'react/set-state-in-effect': 'error',
    'react/set-state-in-render': 'error',
    'react/static-components': 'error',
    'react/unsupported-syntax': 'warn',
    'react/use-memo': 'error',
  },
  overrides: [
    {
      // 최상위 env는 extends로 물려받지 않아 overrides에 둔다
      files: ['**/*'],
      env: { browser: true },
    },
  ],
});
