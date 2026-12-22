import { beforeEach, describe, expect, it } from 'vitest';

import { pageLoad } from '@tests/utils/events';

import '@organisms/Lightbox/lightbox';

const buildLightbox = (counter = '{current} / {total}') => {
  document.body.innerHTML = `
    <a href="/img/a.jpg" data-lightbox="gallery" data-caption="Image A">Screenshot A</a>
    <a href="/img/b.jpg" data-lightbox="gallery" data-caption="Image B">Screenshot B</a>
    <dialog data-lightbox-dialog data-counter="${counter}">
      <img data-lightbox-image src="" alt="" />
      <p data-lightbox-caption></p>
      <span data-lightbox-counter></span>
      <button data-lightbox-prev>Prev</button>
      <button data-lightbox-next>Next</button>
      <button data-lightbox-close>Close</button>
    </dialog>
  `;
};

const dialog = () => document.querySelector<HTMLDialogElement>('[data-lightbox-dialog]')!;
const image = () => document.querySelector<HTMLImageElement>('[data-lightbox-image]')!;
const caption = () => document.querySelector<HTMLElement>('[data-lightbox-caption]')!;
const counter = () => document.querySelector<HTMLElement>('[data-lightbox-counter]')!;
const link = (index = 0) => document.querySelectorAll<HTMLAnchorElement>('a[data-lightbox]')[index]!;

describe('lightbox script', () => {
  beforeEach(() => {
    buildLightbox();
    pageLoad();
  });

  it('opens the dialog and shows the clicked image', () => {
    link(0).click();

    expect(image().src).toContain('/img/a.jpg');
    expect(caption().textContent).toBe('Image A');
    expect(dialog().open).toBe(true);
  });

  it('shows counter with current and total', () => {
    link(0).click();

    expect(counter().textContent).toBe('1 / 2');
  });

  it('hides prev/next buttons when only one image', () => {
    document.body.innerHTML = `
      <a href="/img/solo.jpg" data-lightbox="solo" data-caption="Solo">Solo</a>
      <dialog data-lightbox-dialog data-counter="{current} / {total}">
        <img data-lightbox-image src="" alt="" />
        <p data-lightbox-caption></p>
        <span data-lightbox-counter></span>
        <button data-lightbox-prev>Prev</button>
        <button data-lightbox-next>Next</button>
        <button data-lightbox-close>Close</button>
      </dialog>
    `;
    pageLoad();

    document.querySelector<HTMLAnchorElement>('a[data-lightbox]')!.click();

    expect(document.querySelector<HTMLButtonElement>('[data-lightbox-prev]')!.hidden).toBe(true);
    expect(document.querySelector<HTMLButtonElement>('[data-lightbox-next]')!.hidden).toBe(true);
  });

  it('navigates to the next image', () => {
    link(0).click();

    document.querySelector<HTMLButtonElement>('[data-lightbox-next]')!.click();

    expect(image().src).toContain('/img/b.jpg');
    expect(counter().textContent).toBe('2 / 2');
  });

  it('navigates to the previous image', () => {
    link(1).click();

    document.querySelector<HTMLButtonElement>('[data-lightbox-prev]')!.click();

    expect(image().src).toContain('/img/a.jpg');
  });

  it('wraps around to last image when navigating back from first', () => {
    link(0).click();

    document.querySelector<HTMLButtonElement>('[data-lightbox-prev]')!.click();

    expect(image().src).toContain('/img/b.jpg');
  });

  it('navigates with keyboard arrow keys', () => {
    link(0).click();

    dialog().dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));

    expect(image().src).toContain('/img/b.jpg');

    dialog().dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));

    expect(image().src).toContain('/img/a.jpg');
  });

  it('closes when close button is clicked', () => {
    link(0).click();

    document.querySelector<HTMLButtonElement>('[data-lightbox-close]')!.click();

    expect(dialog().open).toBe(false);
  });

  it('closes when clicking the dialog backdrop', () => {
    link(0).click();

    dialog().dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(dialog().open).toBe(false);
  });

  it('lets the browser open a new tab', () => {
    link(0).dispatchEvent(new MouseEvent('click', { metaKey: true, bubbles: true, cancelable: true }));

    expect(dialog().open).toBe(false);
  });
});
