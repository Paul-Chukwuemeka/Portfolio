import { describe, expect, it } from 'vitest';
import { projects } from '../src/content/projects';
import { site } from '../src/content/site';

describe('site content', () => {
  it('keeps the identity and contact details', () => {
    expect(site.name).toBe('Paul Chukwuemeka');
    expect(site.email).toBe('paulchukwuemeka22@gmail.com');
    expect(site.github).toBe('https://github.com/Paul-Chukwuemeka');
    expect(site.resumePath).toBe('/resume');
    expect(site.location).toContain('Lagos');
  });

  it('introduces mobile and web work', () => {
    const intro = site.intro.join(' ').toLowerCase();
    expect(intro).toContain('mobile');
    expect(intro).toContain('web');
  });
});

describe('project content', () => {
  it('lists the six projects in order', () => {
    expect(projects.map((project) => project.slug)).toEqual([
      'burrow',
      'dropcard',
      'fixxir',
      'harbr',
      'color-theory',
      'mojo',
    ]);
    expect(projects).toHaveLength(6);
  });

  it('gives every project enough detail for a recruiter', () => {
    for (const project of projects) {
      expect(project.name.length, project.slug).toBeGreaterThan(2);
      expect(project.tagline.length, project.slug).toBeGreaterThan(10);
      expect(project.summary.length, project.slug).toBeGreaterThan(80);
      expect(project.decisions.length, project.slug).toBeGreaterThanOrEqual(2);
      expect(project.stack.length, project.slug).toBeGreaterThan(5);
    }
  });

  it('links each public project over https', () => {
    for (const project of projects) {
      for (const link of project.links) {
        expect(link.href, `${project.slug} ${link.label}`).toMatch(/^https:\/\//);
        expect(link.label.length).toBeGreaterThan(2);
      }
    }
  });

  it('marks Fixxir private and gives it no links', () => {
    const fixxir = projects.find((project) => project.slug === 'fixxir');
    expect(fixxir?.private).toBe(true);
    expect(fixxir?.links).toHaveLength(0);
  });

  it('has no placeholders left in the copy', () => {
    expect(JSON.stringify({ site, projects })).not.toMatch(/TODO|lorem|example\.com/i);
  });
});
