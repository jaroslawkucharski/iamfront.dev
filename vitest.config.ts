import type {} from 'vitest/config';

import { getViteConfig } from 'astro/config';

const domTests = ['src/components/**/*.test.ts', 'src/helpers/dom/**/*.test.ts'];

export default getViteConfig({
  test: {
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: [
        'src/**/*.test.ts',
        'src/**/*.config.ts',
        'src/components/atoms/Cursor/**',
        'src/lib/contentful/**',
        'src/helpers/content/**',
        'src/helpers/images/**',
        'src/helpers/richText/**',
        'src/helpers/projects/**',
        'src/helpers/skills/**',
        'src/helpers/files/getCvLink.ts',
        'src/components/molecules/LanguageSwitcher/languageSwitcher.ts',
        'src/components/molecules/PreferenceToggle/preferenceToggle.ts',
        'src/components/organisms/FilterGroup/**',
        'src/components/organisms/Lightbox/**',
        'src/pages/**',
      ],
      reporter: ['text', 'lcov'],
    },
    projects: [
      {
        extends: true,
        test: {
          name: 'node',
          environment: 'node',
          include: ['src/**/*.test.ts'],
          exclude: domTests,
        },
      },
      {
        extends: true,
        test: { name: 'dom', environment: 'node', setupFiles: ['tests/utils/registerDom.ts'], include: domTests },
      },
    ],
  },
});
