import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import BlogPost from './BlogPost';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/blog" element={<div>blog index</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('BlogPost', () => {
  it('renders the MDX body of a known post', () => {
    renderAt('/blog/harness-loops-agents-skills');
    expect(screen.getByRole('heading', { level: 1, name: /Harness Loops, Agents, and Skills/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'The simple analogy' })).toBeInTheDocument(); // from the MDX body
  });
  it('shows the end of the title in blue and the numbers of the migration post', () => {
    renderAt('/blog/python-to-go-live-search-migration');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'How We Moved a Live Python Search API to Go, and 1.7 Million Rows to a New Database',
    );
    expect(screen.getByText('and 1.7 Million Rows to a New Database')).toHaveClass('text-brand-blue');
    expect(screen.getByRole('region', { name: 'The migration in numbers' })).toHaveTextContent('2.4× faster');
  });
  it('redirects an unknown slug to /blog', () => {
    renderAt('/blog/nope');
    expect(screen.getByText('blog index')).toBeInTheDocument();
  });
});
