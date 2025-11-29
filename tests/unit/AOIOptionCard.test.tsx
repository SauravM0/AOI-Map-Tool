import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { AOIOptionCard } from '../../src/components/aoi/AOIOptionCard';

describe('AOIOptionCard', () => {
  it('renders title and subtitle', () => {
    render(<AOIOptionCard title="Test Title" subtitle="Test Subtitle" />);
    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('Test Subtitle')).toBeInTheDocument();
  });

  it('renders without subtitle', () => {
    render(<AOIOptionCard title="Test Title" />);
    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.queryByText('Test Subtitle')).not.toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<AOIOptionCard title="Test Title" onClick={handleClick} />);

    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('has correct accessibility attributes', () => {
    render(<AOIOptionCard title="Test Title" aria-label="Custom Label" />);
    const card = screen.getByRole('button');
    expect(card).toHaveAttribute('aria-label', 'Custom Label');
  });

  it('supports keyboard interaction (Enter/Space)', () => {
    const handleClick = vi.fn();
    render(<AOIOptionCard title="Test Title" onClick={handleClick} />);
    const card = screen.getByRole('button');

    fireEvent.keyDown(card, { key: 'Enter' });
    expect(handleClick).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(card, { key: ' ' });
    expect(handleClick).toHaveBeenCalledTimes(2);
  });
});
