import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Home from '../src/app/page';

describe('home page', () => {
  it('renders the name', () => {
    expect(renderToStaticMarkup(<Home />)).toContain('Paul Chukwuemeka');
  });
});
