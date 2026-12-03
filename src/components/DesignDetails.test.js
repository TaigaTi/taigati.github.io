import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import DesignDetails from './DesignDetails';
import work from '../data/work';

// Swiper ships ESM-only, which CRA's Jest can't load. Projects have a single image, which skips the carousel.
jest.mock('swiper/react', () => ({ Swiper: () => null, SwiperSlide: () => null }), { virtual: true });
jest.mock('swiper/modules', () => ({}), { virtual: true });
jest.mock('swiper/css', () => ({}), { virtual: true });

// jsdom has no matchMedia, which the gallery reads for reduced motion.
window.matchMedia = () => ({ matches: false });

const projects = work.filter((item) => item.type === 'project');

function renderPage(item) {
  window.history.pushState({}, '', `/#/work/${item.id}`);
  render(<MemoryRouter><DesignDetails /></MemoryRouter>);
}

function fact(label) {
  const term = screen.queryByText(label, { selector: 'dt' });
  return term && term.nextElementSibling.textContent;
}

test.each(projects.map((item) => [item.title, item]))('project "%s" has a case-study page', (_title, item) => {
  renderPage(item);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(item.title);
  expect(screen.getByRole('article')).toBeInTheDocument();
  expect(fact('Timeline')).toBeTruthy();
  expect(fact('Tools')).toBe(item.tags.join(', '));
  item.links.forEach((link) => {
    expect(screen.getByRole('link', { name: `${link.label} (opens in a new tab)` })).toHaveAttribute('href', link.url);
  });
});

test('a project without role or team leaves them out', () => {
  const project = projects[0];
  renderPage(project);
  expect(fact('Role')).toBeNull();
  expect(fact('Team')).toBeNull();
});

test('a project shows its role and team when set', () => {
  const project = { ...projects[0], role: 'Solo developer', team: 'Solo' };
  const index = work.indexOf(projects[0]);
  work[index] = project;
  try {
    renderPage(project);
    const facts = within(screen.getByRole('article')).getAllByText(/./, { selector: 'dt' }).map((term) => term.textContent);
    expect(facts).toEqual(['Role', 'Timeline', 'Tools', 'Team']);
    expect(fact('Role')).toBe('Solo developer');
    expect(fact('Team')).toBe('Solo');
  } finally {
    work[index] = projects[0];
  }
});
