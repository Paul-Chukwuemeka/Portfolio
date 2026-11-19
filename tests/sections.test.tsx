import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Contact from '../src/components/Contact';
import Experience from '../src/components/Experience';
import Footer from '../src/components/Footer';
import SectionLabel from '../src/components/SectionLabel';
import Skills from '../src/components/Skills';

describe('section label', () => {
  it('numbers the section', () => {
    expect(
      renderToStaticMarkup(<SectionLabel index="01">Selected work</SectionLabel>),
    ).toContain('01 / Selected work');
  });
});

describe('skills', () => {
  const html = renderToStaticMarkup(<Skills />);

  it('shows the four groups with their skills', () => {
    for (const label of ['Mobile', 'Web', 'Data', 'Quality']) {
      expect(html).toContain(label);
    }
    for (const skill of ['Flutter/Dart', 'Next.js', 'PostgreSQL', 'Playwright']) {
      expect(html).toContain(skill);
    }
  });

  it('uses a description list', () => {
    expect(html).toContain('<dl');
    expect(html).toContain('<dt>Mobile</dt>');
    expect(html).toContain('<dd>');
  });
});

describe('experience', () => {
  const html = renderToStaticMarkup(<Experience />);

  it('lists each role with its dates', () => {
    for (const company of ['Fixxir', 'Early Bell', 'DinnyTech']) {
      expect(html).toContain(company);
    }
    for (const dates of ['2024 to present', 'Oct 2024 to Jul 2026', '2019 to 2024']) {
      expect(html).toContain(dates);
    }
  });

  it('includes the education line', () => {
    expect(html).toContain('BSc Computer Science');
    expect(html).toContain('In progress');
  });
});

describe('contact', () => {
  const html = renderToStaticMarkup(<Contact />);

  it('offers email, GitHub and the resume', () => {
    expect(html).toContain('mailto:paulchukwuemeka22@gmail.com');
    expect(html).toContain('https://github.com/Paul-Chukwuemeka');
    expect(html).toContain('href="/resume"');
    expect(html).toContain('class="primary-link"');
    expect(html).toContain('class="contact-line"');
  });

  it('marks the GitHub link as external', () => {
    const anchor = html.match(
      /<a[^>]*href="https:\/\/github\.com\/Paul-Chukwuemeka"[\s\S]*?<\/a>/,
    )?.[0];
    expect(anchor).toContain('target="_blank"');
    expect(anchor).toContain('rel="noreferrer"');
    expect(anchor).toContain('(opens in a new tab)');
  });
});

describe('footer', () => {
  const html = renderToStaticMarkup(<Footer />);

  it('signs the page without adding links', () => {
    expect(html).toContain('Paul Chukwuemeka');
    expect(html).toContain('Lagos, Nigeria');
    expect(html).toContain('2026');
    expect(html).not.toContain('<a ');
  });
});
