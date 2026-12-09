import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NavBar from './NavBar';

afterEach(() => vi.unstubAllGlobals());

const renderNavBar = (path = '/') => render(<MemoryRouter><NavBar path={path} /></MemoryRouter>);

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

test('tapping inside the menu but not on a link keeps it open', () => {
  renderNavBar();
  openMenu();
  const drawer = document.getElementById('drawer');
  const name = within(drawer).getByText('Tarika Birch');
  const subtitle = within(drawer).getByText('Software Engineer');
  const bottomImage = drawer.querySelector('img[src="software-engineer.png"]');
  for (const target of [name, subtitle, bottomImage, drawer]) {
    fireEvent.click(target);
    expect(menuButton()).toHaveAttribute('aria-expanded', 'true');
  }
});

test('Escape closes the menu and returns focus to the menu button', async () => {
  renderNavBar();
  openMenu();
  fireEvent.keyDown(screen.getByRole('link', { name: 'Home' }), { key: 'Escape' });
  expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
  await waitFor(() => expect(menuButton()).toHaveFocus());
});

// Safari doesn't focus a button on click or tap.
test('Escape returns focus to the menu button when a click opened the menu without focusing it', async () => {
  renderNavBar();
  fireEvent.click(menuButton());
  fireEvent.keyDown(screen.getByRole('link', { name: 'Home' }), { key: 'Escape' });
  await waitFor(() => expect(menuButton()).toHaveFocus());
});

test('the open menu is a dialog named Menu', () => {
  renderNavBar();
  openMenu();
  expect(screen.getByRole('dialog', { name: 'Menu' })).toHaveAttribute('aria-modal', 'true');
});

test('the close button closes the menu and returns focus to the menu button', async () => {
  renderNavBar();
  openMenu();
  fireEvent.click(screen.getByRole('button', { name: 'Close menu' }));
  expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
  await waitFor(() => expect(menuButton()).toHaveFocus());
});

// Safari doesn't focus a button on click or tap.
test('the close button returns focus to the menu button when a click opened the menu without focusing it', async () => {
  renderNavBar();
  fireEvent.click(menuButton());
  fireEvent.click(screen.getByRole('button', { name: 'Close menu' }));
  await waitFor(() => expect(menuButton()).toHaveFocus());
});

test('the open menu announces "Software Engineer" once', () => {
  renderNavBar();
  openMenu();
  expect(screen.getByText('Software Engineer')).toBeInTheDocument();
  expect(screen.queryByRole('img', { name: 'Software Engineer' })).not.toBeInTheDocument();
});

test('the current page link is marked aria-current on desktop and in the menu', () => {
  renderNavBar('/work/9');
  const desktopLink = screen.getByRole('link', { name: 'My Work' });
  expect(desktopLink).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
  expect(screen.getByRole('link', { name: 'Awards' })).not.toHaveAttribute('aria-current');
  openMenu();
  const menuLink = screen.getAllByRole('link', { name: 'My Work', hidden: true }).find((link) => link !== desktopLink);
  expect(menuLink).toHaveAttribute('aria-current', 'page');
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
