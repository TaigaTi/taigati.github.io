import { fireEvent, render, screen } from '@testing-library/react';
import Contact from './Contact';

const labels = ['Email', 'LinkedIn', 'GitHub', 'Medium', 'YouTube'];

const openPanel = () => screen.getByRole('tabpanel');

test('lists every contact method as a tab, with Email open', () => {
  render(<Contact />);
  const tabs = screen.getAllByRole('tab');
  expect(tabs.map((tab) => tab.textContent)).toEqual(labels);
  expect(screen.getByRole('tab', { name: 'Email' })).toHaveAttribute('aria-selected', 'true');
  expect(openPanel()).toHaveAccessibleName('Email');
  expect(screen.getByRole('link', { name: 'Send Email' })).toHaveAttribute('href', 'mailto:tarikabirch@gmail.com');
});

test('only the open tab is in the tab order', () => {
  render(<Contact />);
  const tabIndexes = screen.getAllByRole('tab').map((tab) => tab.getAttribute('tabindex'));
  expect(tabIndexes).toEqual(['0', '-1', '-1', '-1', '-1']);
});

test('clicking a tab opens its panel', () => {
  render(<Contact />);
  fireEvent.click(screen.getByRole('tab', { name: 'GitHub' }));
  expect(screen.getByRole('tab', { name: 'GitHub' })).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByRole('tab', { name: 'Email' })).toHaveAttribute('aria-selected', 'false');
  expect(openPanel()).toHaveAccessibleName('GitHub');
  expect(screen.getByRole('link', { name: 'View GitHub' })).toHaveAttribute('href', 'https://github.com/taigati');
});

test.each([
  ['ArrowDown', 'Email', 'LinkedIn'],
  ['ArrowUp', 'LinkedIn', 'Email'],
  ['ArrowUp', 'Email', 'YouTube'],
  ['ArrowDown', 'YouTube', 'Email'],
  ['End', 'Email', 'YouTube'],
  ['Home', 'YouTube', 'Email'],
])('%s from %s moves focus to and opens %s', (key, from, to) => {
  render(<Contact />);
  fireEvent.click(screen.getByRole('tab', { name: from }));
  fireEvent.keyDown(screen.getByRole('tab', { name: from }), { key });
  const target = screen.getByRole('tab', { name: to });
  expect(target).toHaveFocus();
  expect(target).toHaveAttribute('aria-selected', 'true');
  expect(openPanel()).toHaveAccessibleName(to);
});
