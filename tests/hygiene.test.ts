import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('repository hygiene', () => {
  it('ignores generated test and TypeScript artifacts', () => {
    const ignore = readFileSync(new URL('../.gitignore', import.meta.url), 'utf8');
    expect(ignore).toContain('test-results/');
    expect(ignore).toContain('tsconfig.tsbuildinfo');
  });
});
