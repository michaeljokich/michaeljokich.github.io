import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Projects from './Projects';
import projects from '../data/projects';

describe('Projects filter', () => {
  it('shows every project by default', () => {
    render(<Projects />);
    expect(screen.getAllByRole('article')).toHaveLength(projects.length);
  });

  it('shows only projects that use the selected tech', async () => {
    const user = userEvent.setup();
    render(<Projects />);
    const chip = screen.getByRole('button', { name: 'Google ADK' });

    await user.click(chip);

    const expected = projects.filter((p) => p.tech.includes('Google ADK'));
    expect(screen.getAllByRole('article')).toHaveLength(expected.length);
    expect(chip).toHaveAttribute('aria-pressed', 'true');
  });

  it('shows all projects again when the selected chip is clicked twice', async () => {
    const user = userEvent.setup();
    render(<Projects />);
    const chip = screen.getByRole('button', { name: 'Google ADK' });

    await user.click(chip);
    await user.click(chip);

    expect(screen.getAllByRole('article')).toHaveLength(projects.length);
  });
});