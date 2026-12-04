import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Reveal from './Reveal';

describe('Reveal', () => {
  it('shows content right away when the browser cannot watch scrolling', () => {
    // The test environment has no IntersectionObserver, like some older browsers
    render(
      <Reveal>
        <p>Hello</p>
      </Reveal>,
    );
    expect(screen.getByText('Hello').parentElement).toHaveClass('is-visible');
  });
});
