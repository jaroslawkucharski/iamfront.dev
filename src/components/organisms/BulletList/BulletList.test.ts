import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import BulletList from '@organisms/BulletList/BulletList.astro';

describe('BulletList', () => {
  it('renders all items', async () => {
    const bulletList = await renderToString(BulletList, {
      props: { items: ['React', 'TypeScript', 'Node.js'] },
    });

    expect(bulletList).toContain('data-testid="bullet-list"');
    expect(bulletList).toContain('React');
    expect(bulletList).toContain('TypeScript');
    expect(bulletList).toContain('Node.js');
  });

  it('renders HTML content in items', async () => {
    const bulletList = await renderToString(BulletList, {
      props: { items: ['<strong>Bold item</strong>'] },
    });

    expect(bulletList).toContain('Bold item');
  });
});
