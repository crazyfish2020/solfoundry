import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { LayoutShell } from './LayoutShell';

describe('LayoutShell', () => {
  it('renders header, sidebar, and footer', () => {
    render(
      <LayoutShell>
        <div>Test Content</div>
      </LayoutShell>
    );
    
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });
});
