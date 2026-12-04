import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Projects from './Projects';
import projects from '../data/projects';

describe('Project detail view', () => {
  it('opens the full write-up for a project and closes it', async () => {
    const user = userEvent.setup();
    render(<Projects />);

    await user.click(
      screen.getByRole('button', { name: `Read more about ${projects[0].title}` }),
    );

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('open');
    expect(within(dialog).getByRole('heading', { name: projects[0].title })).toBeInTheDocument();

    await user.click(within(dialog).getByRole('button', { name: 'Close' }));

    expect(dialog).not.toHaveAttribute('open');
  });
});
