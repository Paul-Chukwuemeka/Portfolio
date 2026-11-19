import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import ProjectList from '../src/components/ProjectList';

const html = renderToStaticMarkup(<ProjectList />);
const blocks = html.split('<details').slice(1);

function summaryOf(block: string): string {
  return block.slice(0, block.indexOf('</summary>'));
}

describe('project list', () => {
  it('renders six closed rows', () => {
    expect(blocks).toHaveLength(6);
    expect(html).not.toMatch(/<details[^>]*\sopen/);
    expect((html.match(/<details[^>]*><summary/g) ?? [])).toHaveLength(6);
  });

  it('orders the rows for a mobile and web reader', () => {
    const names = ['Burrow', 'Dropcard', 'Fixxir', 'harbr', 'Color Theory', 'MoJo'];
    const positions = names.map((name) => html.indexOf(name));
    for (let index = 1; index < positions.length; index += 1) {
      expect(positions[index], names[index]).toBeGreaterThan(positions[index - 1]);
    }
  });

  it('shows the number, name, tagline and stack when closed', () => {
    const summaries = blocks.map(summaryOf);
    expect(summaries[0]).toContain('01');
    expect(summaries[0]).toContain('Burrow');
    expect(summaries[0]).toContain('Offline-first e-book reader for Android');
    expect(summaries[0]).toContain('Flutter + Rust');
    expect(summaries[1]).toContain('Next.js + Prisma');
  });

  it('keeps the private Fixxir row free of links', () => {
    const fixxir = blocks.find((block) => block.includes('Fixxir')) ?? '';
    expect(fixxir).toContain('Industry work. Private codebase.');
    expect(fixxir).not.toContain('<a');
  });

  it('links Dropcard to its live site', () => {
    const dropcard = blocks.find((block) => block.includes('Dropcard')) ?? '';
    expect(dropcard).toContain('https://linkdrop-five.vercel.app');
    expect(dropcard).toContain('https://github.com/Paul-Chukwuemeka/linkdrop');
  });

  it('marks every external link as external', () => {
    const anchors = html.match(/<a[^>]*>/g) ?? [];
    expect(anchors.length).toBeGreaterThan(0);
    for (const anchor of anchors) {
      expect(anchor).toContain('target="_blank"');
      expect(anchor).toContain('rel="noreferrer"');
    }
  });
});
