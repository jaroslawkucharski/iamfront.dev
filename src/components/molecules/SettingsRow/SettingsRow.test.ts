import { describe, expect, it } from 'vitest';

import { renderToString } from '@tests/utils/render';

import SettingsRow from '@molecules/SettingsRow/SettingsRow.astro';

describe('SettingsRow', () => {
  it('renders label text and slot', async () => {
    const settingsRow = await renderToString(SettingsRow, {
      props: { label: 'Theme' },
      slots: { default: '<button>Toggle</button>' },
    });

    expect(settingsRow).toContain('data-testid="settings-row"');
    expect(settingsRow).toContain('Theme');
    expect(settingsRow).toContain('Toggle');
  });

  it('sets id when labelId is provided', async () => {
    const settingsRow = await renderToString(SettingsRow, {
      props: { label: 'Motion', labelId: 'motion-label' },
      slots: { default: '' },
    });

    expect(settingsRow).toContain('id="motion-label"');
  });

  it('hides label from AT when hiddenLabel is true', async () => {
    const settingsRow = await renderToString(SettingsRow, {
      props: { label: 'Language', hiddenLabel: true },
      slots: { default: '' },
    });

    expect(settingsRow).toContain('aria-hidden="true"');
  });
});
