import { renderToString } from '@tests/utils/render';
import { describe, expect, it } from 'vitest';

import FormField from '@organisms/FormField/FormField.astro';

const errors = { required: 'This field is required', minlength: 'At least {min} characters' };

describe('FormField', () => {
  it('renders label and input', async () => {
    const formField = await renderToString(FormField, {
      props: { id: 'name', name: 'name', label: 'Your name', errors },
    });

    expect(formField).toContain('data-testid="form-field"');
    expect(formField).toContain('Your name');
    expect(formField).toContain('for="name"');
    expect(formField).toContain('id="name"');
  });

  it('renders a textarea when multiline', async () => {
    const formField = await renderToString(FormField, {
      props: { id: 'message', name: 'message', label: 'Message', multiline: true, errors },
    });

    expect(formField).toContain('id="message"');
    expect(formField).toContain('name="message"');
    expect(formField).not.toContain('type=');
  });

  it('renders a select when options are given', async () => {
    const options = [
      { value: '', label: 'Pick one' },
      { value: 'a', label: 'Option A' },
    ];

    const formField = await renderToString(FormField, {
      props: { id: 'topic', name: 'topic', label: 'Topic', options, errors },
    });

    expect(formField).toContain('id="topic"');
    expect(formField).toContain('Option A');
  });

  it('marks field as required', async () => {
    const formField = await renderToString(FormField, {
      props: { id: 'email', name: 'email', label: 'Email', required: true, errors },
    });

    expect(formField).toContain('required');
  });
});
