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

  it('offers email, GitHub and resume', () => {
    expect(html).toContain('mailto:paulchukwuemeka22@gmail.com');
    expect(html).toContain('https://github.com/Paul-Chukwuemeka');
    expect(html).toContain('href="/resume"');
  });

  it('offers jump links to each section', () => {
    for (const target of ['#work', '#skills', '#experience', '#contact']) {
      expect(html).toContain(`href="${target}"`);
    }
  });

  it('marks the GitHub link as external', () => {
    const anchor = html.match(
      /<a[^>]*href="https:\/\/github\.com\/Paul-Chukwuemeka"[\s\S]*?<\/a>/,
    )?.[0];
    expect(anchor).toBeDefined();
    expect(anchor).toContain('target="_blank"');
    expect(anchor).toContain('rel="noreferrer"');
    expect(anchor).toContain('aria-hidden="true"');
    expect(anchor).toContain('(opens in a new tab)');
  });
});

describe('page metadata', () => {
  it('describes the page for search results', () => {
    expect(String(metadata.title)).toContain('Paul Chukwuemeka');
    expect(String(metadata.description)).toContain('mobile and web engineer');
    expect(metadata.icons).toEqual({ icon: '/favicon.svg' });
  });
});
