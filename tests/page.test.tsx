import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Home from '../src/app/page';

const html = renderToStaticMarkup(<Home />);

describe('portfolio page', () => {
  it('has one main heading and a skip link', () => {
    expect((html.match(/<h1/g) ?? [])).toHaveLength(1);
    expect(html).toContain('class="skip-link" href="#main"');
    expect(html).toContain('<main id="main"');
  });

  it('has a section for each part of the page', () => {
    for (const id of ['work', 'skills', 'experience', 'contact']) {
      expect(html).toContain(`id="${id}"`);
    }
  });

  it('says mobile and web in the opening', () => {
    const opening = html.slice(0, html.indexOf('id="work"')).toLowerCase();
    expect(opening).toContain('mobile');
    expect(opening).toContain('web');
  });

  it('leads with Burrow', () => {
    expect(html.indexOf('Burrow')).toBeLessThan(html.indexOf('Dropcard'));
  });

  it('numbers the sections', () => {
    for (const label of [
      '01 / Selected work',
      '02 / Skills',
      '03 / Experience',
      '04 / Contact',
    ]) {
      expect(html).toContain(label);
    }
  });

  it('uses real headings for each section', () => {
    expect((html.match(/<h2/g) ?? [])).toHaveLength(4);
  });
});
