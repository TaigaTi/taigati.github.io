import { dateValue, byDate } from './awardDates';

const award = (title, issued) => ({ title, issued });
const titles = (items) => items.map((item) => item.title);

test.each([
  ['Nov 2018', 2018 * 12 + 10],
  ['June 2025', 2025 * 12 + 5],
  ['November 2019', 2019 * 12 + 10],
  ['  Jan   2026 ', 2026 * 12],
  ['2021', 2021 * 12 + 11],
  [' 2021 ', 2021 * 12 + 11],
])('dateValue("%s") is sortable', (issued, expected) => {
  expect(dateValue(issued)).toBe(expected);
});

test.each([undefined, '', 'Soon', '2021-06', '06/2021', '12'])('dateValue(%p) is undated', (issued) => {
  expect(dateValue(issued)).toBeNull();
});

const items = [
  award('Undated B'),
  award('Mid', 'Jun 2023'),
  award('Old', 'Nov 2018'),
  award('Undated A', ''),
  award('New', 'Jan 2026'),
  award('Also mid', 'Jun 2023'),
];

test('newest first puts undated items last, sorted by title', () => {
  expect(titles([...items].sort(byDate(-1)))).toEqual(['New', 'Also mid', 'Mid', 'Old', 'Undated A', 'Undated B']);
});

test('oldest first still puts undated items last', () => {
  expect(titles([...items].sort(byDate(1)))).toEqual(['Old', 'Also mid', 'Mid', 'New', 'Undated A', 'Undated B']);
});

const yearOnly = [
  award('Nov', 'Nov 2021'),
  award('Year only', '2021'),
  award('Old', 'Mar 2020'),
  award('New', 'Jan 2022'),
];

test('newest first sorts a year-only date as December of that year', () => {
  expect(titles([...yearOnly].sort(byDate(-1)))).toEqual(['New', 'Year only', 'Nov', 'Old']);
});

test('oldest first sorts a year-only date as December of that year', () => {
  expect(titles([...yearOnly].sort(byDate(1)))).toEqual(['Old', 'Nov', 'Year only', 'New']);
});
