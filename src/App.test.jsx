import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

afterEach(() => {
  window.location.hash = '';
});

test('renders the home page with name and main sections', () => {
  render(<App />);
  expect(screen.getAllByText('Tarika Birch').length).toBeGreaterThan(0);
  expect(screen.getByText('Experience')).toBeInTheDocument();
  expect(screen.getByText('Certificates')).toBeInTheDocument();
});

test('the skip link moves focus to the main content without changing the route', () => {
  window.location.hash = '#/work';
  render(<App />);
  const skipLink = screen.getAllByRole('link')[0];
  expect(skipLink).toHaveTextContent('Skip to content');
  fireEvent.click(skipLink);
  expect(screen.getByRole('main')).toHaveFocus();
  expect(window.location.hash).toBe('#/work');
  expect(screen.getByRole('heading', { level: 1, name: 'My Work' })).toBeInTheDocument();
});
