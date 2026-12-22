import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import MediaBlock from '@atoms/MediaBlock/MediaBlock.astro';

describe('MediaBlock', () => {
  it('renders content and media slots with data-testid', async () => {
    const mediaBlock = await renderToString(MediaBlock, {
      slots: { default: 'Main content', media: 'Media here' },
    });

    expect(mediaBlock).toContain('data-testid="media-block"');
    expect(mediaBlock).toContain('Main content');
    expect(mediaBlock).toContain('Media here');
  });
});
