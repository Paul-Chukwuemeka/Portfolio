import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Header from '../src/components/Header';
import { metadata } from '../src/app/layout';

describe('header', () => {
  const html = renderToStaticMarkup(<Header />);

  it('names Paul and says what he does and where he is', () => {
    expect(html).toContain('<h1>Paul Chukwuemeka</h1>');
    expect(html).toContain('Mobile and web engineer');
    expect(html).toContain('Lagos, Nigeria (UTC+1)');
    expect(html).toContain('Open to mobile and web roles.');
  });

  it('shows the role and the availability pill', () => {
    expect(html).toContain('class="header-role"');
    expect(html).toContain('class="status-pill"');
    expect(html).toContain('<span class="status-dot" aria-hidden="true"></span>');
  });

  it('offers jump links to each section', () => {
    for (const target of ['#work', '#skills', '#experience', '#contact']) {
      expect(html).toContain(`href="${target}"`);
    }
  });
});

describe('page metadata', () => {
  it('describes the page for search results', () => {
    expect(String(metadata.title)).toContain('Paul Chukwuemeka');
    expect(String(metadata.description)).toContain('mobile and web engineer');
    expect(metadata.icons).toEqual({ icon: '/favicon.svg' });
  });
});
