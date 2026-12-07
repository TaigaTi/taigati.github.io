import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NavBar from './NavBar';

afterEach(() => vi.unstubAllGlobals());

const renderNavBar = () => render(<MemoryRouter><NavBar path="/" /></MemoryRouter>);

// The open drawer is a modal, so the page behind it, menu button included, is aria-hidden.
const menuButton = () => screen.getByRole('button', { name: 'Open menu', hidden: true });

const openMenu = () => {
  menuButton().focus();
  fireEvent.click(menuButton());
};

test('the menu button says whether the menu is open', () => {
  renderNavBar();
  expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
  expect(menuButton()).toHaveAttribute('aria-controls', 'drawer');
  openMenu();
  expect(menuButton()).toHaveAttribute('aria-expanded', 'true');
});

test('tabbing through the open menu keeps it open', () => {
  renderNavBar();
  openMenu();
  for (const link of screen.getAllByRole('link')) {
    fireEvent.keyDown(link, { key: 'Tab' });
  }
  expect(menuButton()).toHaveAttribute('aria-expanded', 'true');
});

test('choosing a link closes the menu', () => {
  renderNavBar();
  openMenu();
  fireEvent.click(screen.getByRole('link', { name: 'Awards' }));
  expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
});

test('Escape closes the menu and returns focus to the menu button', async () => {
  renderNavBar();
  openMenu();
  fireEvent.keyDown(screen.getByRole('link', { name: 'Home' }), { key: 'Escape' });
  expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
  await waitFor(() => expect(menuButton()).toHaveFocus());
});

test('the open menu announces "Software Engineer" once', () => {
  renderNavBar();
  openMenu();
  expect(screen.getByRole('heading', { name: 'Software Engineer' })).toBeInTheDocument();
  expect(screen.queryByRole('img', { name: 'Software Engineer' })).not.toBeInTheDocument();
});

test('the logo jumps to the top instead of scrolling when reduced motion is on', () => {
  vi.stubGlobal('matchMedia', (query) => ({
    matches: query === '(prefers-reduced-motion: reduce)',
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
  renderNavBar();
  fireEvent.click(screen.getByRole('link', { name: 'Tarika Birch' }));
  expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior: 'auto' });
});
