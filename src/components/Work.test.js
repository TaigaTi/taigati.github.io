import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router-dom';
import Work from './Work';
import work from '../data/work';

function Location() {
  const { search } = useLocation();
  return <output data-testid="search">{search}</output>;
}

function renderAt(url) {
  render(
    <MemoryRouter initialEntries={[url]}>
      <Work />
      <Location />
    </MemoryRouter>
  );
}

const shownTitles = () => screen.getAllByRole('link').map((card) => within(card).getByRole('heading').textContent);
const titlesOf = (items) => items.map((item) => item.title);
const pressed = () => screen.getByRole('button', { pressed: true });

const expected = {
  all: work,
  'case-studies': work.filter((item) => item.type === 'case-study'),
  engineering: work.filter((item) => item.categories.includes('Engineering')),
  design: work.filter((item) => item.categories.includes('Design')),
};

test.each(Object.entries(expected))('?filter=%s shows the matching work', (filter, items) => {
  renderAt(`/work?filter=${filter}`);
  expect(items.length).toBeGreaterThan(0);
  expect(shownTitles()).toEqual(titlesOf(items));
  expect(screen.getByText(`${items.length} items shown`)).toBeInTheDocument();
});

test('an unknown filter falls back to All', () => {
  renderAt('/work?filter=nonsense');
  expect(pressed()).toHaveTextContent('All');
  expect(shownTitles()).toEqual(titlesOf(work));
});

test('choosing a filter updates the list and the URL', async () => {
  renderAt('/work');
  expect(pressed()).toHaveTextContent('All');

  userEvent.click(screen.getByRole('button', { name: 'Design' }));
  await waitFor(() => expect(pressed()).toHaveTextContent('Design'));
  expect(shownTitles()).toEqual(titlesOf(expected.design));
  expect(screen.getByTestId('search')).toHaveTextContent('?filter=design');

  userEvent.click(screen.getByRole('button', { name: 'All' }));
  await waitFor(() => expect(pressed()).toHaveTextContent('All'));
  expect(shownTitles()).toEqual(titlesOf(work));
  expect(screen.getByTestId('search')).toBeEmptyDOMElement();
});
