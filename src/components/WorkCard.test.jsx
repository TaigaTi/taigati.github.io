import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import WorkCard from './WorkCard';
import work from '../data/work';

test.each(work.map((item) => [item.type, item.title, item]))(
  '%s "%s" opens its own page on the site',
  (_type, _title, item) => {
    render(<MemoryRouter><WorkCard item={item} /></MemoryRouter>);
    const card = screen.getByRole('link');
    expect(card).toHaveAttribute('href', `/work/${item.id}`);
    expect(card).not.toHaveAttribute('target');
  }
);

test('the title is an h2 by default and can be another heading level', () => {
  const { unmount } = render(<MemoryRouter><WorkCard item={work[0]} /></MemoryRouter>);
  expect(screen.getByRole('heading', { level: 2, name: work[0].title })).toBeInTheDocument();
  unmount();
  render(<MemoryRouter><WorkCard item={work[0]} headingLevel="h3" /></MemoryRouter>);
  expect(screen.getByRole('heading', { level: 3, name: work[0].title })).toBeInTheDocument();
});
