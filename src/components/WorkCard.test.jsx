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
