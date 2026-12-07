import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Awards from './Awards';
import awards from '../data/awards';
import { byDate } from '../utils/awardDates';

function renderAt(url = '/awards') {
  return render(
    <MemoryRouter initialEntries={[url]}>
      <Awards />
    </MemoryRouter>
  );
}

const shownCount = () => Number(screen.getByText(/of \d+ shown/).textContent.split(' ')[0]);
const cardTitles = (container, section) =>
  [...container.querySelectorAll(`#${section} .award-info h3`)].map((title) => title.textContent);
const titlesOf = (items) => items.map((award) => award.title);
const ofType = (type) => awards.filter((award) => award.type === type);

test('shows every award and certificate, newest first, by default', () => {
  const { container } = renderAt();
  expect(screen.getByText(`${awards.length} of ${awards.length} shown`)).toBeInTheDocument();
  expect(cardTitles(container, 'awards')).toEqual(titlesOf(ofType('award').sort(byDate(-1))));
  expect(cardTitles(container, 'certificates')).toEqual(titlesOf(ofType('certificate').sort(byDate(-1))));
  expect(screen.queryByRole('button', { name: 'Clear filters' })).not.toBeInTheDocument();
});

test.each(['award', 'certificate'])('?type=%s shows only that type', (type) => {
  renderAt(`/awards?type=${type}`);
  expect(screen.getByLabelText('Type')).toHaveValue(type);
  expect(shownCount()).toBe(ofType(type).length);
});

test('an unknown ?type= shows everything', () => {
  renderAt('/awards?type=nonsense');
  expect(screen.getByLabelText('Type')).toHaveValue('all');
  expect(shownCount()).toBe(awards.length);
});

test('search matches title, issuer and date, ignoring case', () => {
  renderAt();
  const search = screen.getByLabelText('Search awards and certificates');

  userEvent.type(search, 'ZINDI');
  expect(shownCount()).toBe(awards.filter((award) => award.issuer === 'Zindi').length);

  userEvent.clear(search);
  userEvent.type(search, 'nov 2019');
  expect(shownCount()).toBe(awards.filter((award) => award.issued === 'Nov 2019').length);
});

test('the issuer filter combines with the type filter', () => {
  renderAt();
  userEvent.selectOptions(screen.getByLabelText('Issuer'), 'Coursera');
  expect(shownCount()).toBe(awards.filter((award) => award.issuer === 'Coursera').length);

  // Coursera only issues certificates, so asking for its awards must show nothing.
  userEvent.selectOptions(screen.getByLabelText('Type'), 'award');
  expect(shownCount()).toBe(0);
});

test('sorting reorders the cards in each section', () => {
  const { container } = renderAt();
  const byTitle = (a, b) => a.title.localeCompare(b.title);

  userEvent.selectOptions(screen.getByLabelText('Sort'), 'az');
  expect(cardTitles(container, 'certificates')).toEqual(titlesOf(ofType('certificate').sort(byTitle)));

  userEvent.selectOptions(screen.getByLabelText('Sort'), 'oldest');
  expect(cardTitles(container, 'certificates')).toEqual(titlesOf(ofType('certificate').sort(byDate(1))));
});

test('no matches shows an empty state, and Clear filters brings everything back', async () => {
  renderAt();
  userEvent.type(screen.getByLabelText('Search awards and certificates'), 'no such award');
  expect(screen.getByText('No awards or certificates match your search.')).toBeInTheDocument();
  expect(shownCount()).toBe(0);

  userEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
  await waitFor(() => expect(shownCount()).toBe(awards.length));
  expect(screen.getByLabelText('Search awards and certificates')).toHaveValue('');
});

// Safari doesn't focus a button on click or tap.
test('closing a certificate returns focus to its card when a click opened it without focusing it', async () => {
  renderAt();
  const withImage = awards.find((award) => award.image);
  const [card] = screen.getAllByRole('button', { name: new RegExp(withImage.title) });
  fireEvent.click(card);
  fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
  await waitFor(() => expect(card).toHaveFocus());
});
