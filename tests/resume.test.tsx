import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import ResumePage from '../src/app/resume/page';

const html = renderToStaticMarkup(<ResumePage />);

describe('resume page', () => {
  it('names Paul and gives his role and email', () => {
    expect((html.match(/<h1/g) ?? [])).toHaveLength(1);
    expect(html).toContain('<h1>Paul Chukwuemeka</h1>');
    expect(html).toContain('Mobile and web engineer');
    expect(html).toContain('mailto:paulchukwuemeka22@gmail.com');
  });

  it('lists every employer and the education line', () => {
    for (const text of ['Fixxir', 'Early Bell', 'DinnyTech', 'BSc Computer Science']) {
      expect(html).toContain(text);
    }
  });

  it('lists the skill groups', () => {
    for (const label of ['Mobile', 'Web', 'Data', 'Quality']) {
      expect(html).toContain(label);
    }
  });

  it('features three representative projects without accordions', () => {
    for (const name of ['Burrow', 'Dropcard', 'Fixxir']) {
      expect(html).toContain(name);
    }
    expect(html).not.toContain('<details');
  });

  it('links back to the portfolio', () => {
    expect(html).toContain('class="no-print" href="/"');
    expect(html).toContain('Back to portfolio');
  });

  it('offers the PDF as a download', () => {
    expect(html).toContain('href="/paul-chukwuemeka-resume.pdf"');
    expect(html).toContain('download=""');
    expect(html).toContain('Download resume (PDF)');
  });
});
