import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import DesignDetails from './DesignDetails';
import App from '../App';
import work from '../data/work';

// Swiper ships ESM-only, which CRA's Jest can't load, so carousels render only their controls here.
jest.mock('swiper/react', () => ({ Swiper: () => null, SwiperSlide: () => null }), { virtual: true });
jest.mock('swiper/modules', () => ({}), { virtual: true });
jest.mock('swiper/css', () => ({}), { virtual: true });

// jsdom has no matchMedia, which the gallery reads for reduced motion.
window.matchMedia = () => ({ matches: false });

const projects = work.filter((item) => item.type === 'project');
const designs = work.filter((item) => item.type === 'design');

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

test.each(designs.map((item) => [item.title, item]))('design "%s" has a case-study page', (_title, item) => {
  renderPage(item);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(item.title);
  expect(screen.getByRole('article')).toBeInTheDocument();
  expect(fact('Timeline')).toBeTruthy();
  expect(fact('Tools')).toBe(item.tags.join(', '));
  (item.links ?? []).forEach((link) => {
    expect(screen.getByRole('link', { name: `${link.label} (opens in a new tab)` })).toHaveAttribute('href', link.url);
  });
});

// Renders a page for a copy of an existing project with the given fields changed.
function renderProjectWith(fields) {
  const original = projects[0];
  const index = work.indexOf(original);
  const project = { ...original, ...fields };
  work[index] = project;
  try {
    renderPage(project);
  } finally {
    work[index] = original;
  }
}

function factLabels() {
  return within(screen.getByRole('article')).queryAllByText(/./, { selector: 'dt' }).map((term) => term.textContent);
}

test('a project without role or team shows only its timeline and tools', () => {
  renderProjectWith({ role: undefined, team: undefined, startDate: '2024-03', endDate: '2024-07', tags: ['React', 'Node.js'] });
  expect(factLabels()).toEqual(['Timeline', 'Tools']);
  expect(fact('Timeline')).toBe('March to July 2024');
  expect(fact('Tools')).toBe('React, Node.js');
});

test('a project shows its role and team when set', () => {
  renderProjectWith({ role: 'Solo developer', team: 'Solo' });
  expect(factLabels()).toEqual(['Role', 'Timeline', 'Tools', 'Team']);
  expect(fact('Role')).toBe('Solo developer');
  expect(fact('Team')).toBe('Solo');
});

test('a project without dates or tags leaves those facts out', () => {
  renderProjectWith({ role: undefined, team: undefined, startDate: undefined, endDate: undefined, tags: [] });
  expect(factLabels()).toEqual([]);
});

test('a page opens with the short description and gives the long one after the facts', () => {
  renderProjectWith({ team: 'Solo', shortDescription: 'A memory game.', longDescription: ['Built in React.', 'With sound.'] });
  expect(screen.getByText('A memory game.')).toHaveClass('case-study-lede');
  const summary = screen.getByText('Built in React. With sound.');
  expect(summary).toHaveClass('case-study-summary');
  const lastFact = screen.getByText('Team', { selector: 'dt' });
  expect(lastFact.compareDocumentPosition(summary) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});

test('a long description that only repeats the short one is not shown twice', () => {
  renderProjectWith({ shortDescription: 'Designed & developed the company website', longDescription: ['Designed and developed the company website.'] });
  expect(screen.getByText('Designed & developed the company website')).toHaveClass('case-study-lede');
  expect(screen.queryByText('Designed and developed the company website.')).not.toBeInTheDocument();
});

test('a page with a written story opens with its long description, once', () => {
  renderProjectWith({ shortDescription: 'Card text.', longDescription: ['The fuller opening line.'], caseStudy: { sections: [{ title: 'The problem', paragraphs: ['Why it was built.'] }] } });
  expect(screen.getByText('The fuller opening line.')).toHaveClass('case-study-lede');
  expect(screen.getAllByText('The fuller opening line.')).toHaveLength(1);
  expect(screen.queryByText('Card text.')).not.toBeInTheDocument();
});

test('a project whose case study only adds sections keeps its facts and links', () => {
  const link = projects[0].links[0];
  renderProjectWith({ caseStudy: { sections: [{ title: 'The problem', paragraphs: ['Why it was built.'] }] } });
  expect(screen.getByRole('heading', { level: 2, name: 'The problem' })).toBeInTheDocument();
  expect(factLabels()).toContain('Timeline');
  expect(screen.getAllByRole('link', { name: `${link.label} (opens in a new tab)` })).toHaveLength(2);
});

test('case studies with a story repeat their links at the end', () => {
  const caseStudy = work.find((item) => item.caseStudy?.sections?.length && item.caseStudy.links?.length);
  renderPage(caseStudy);
  const link = caseStudy.caseStudy.links[0];
  expect(screen.getAllByRole('link', { name: `${link.label} (opens in a new tab)` })).toHaveLength(2);
});

test.each(['999', 'not-a-number', ''])('an unknown id ("%s") shows the 404 page', (id) => {
  window.history.pushState({}, '', `/#/work/${id}`);
  render(<MemoryRouter><DesignDetails /></MemoryRouter>);
  expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument();
  expect(screen.queryByRole('article')).not.toBeInTheDocument();
});

test('old /designs/:id links still open the work page', () => {
  const [item] = designs;
  window.history.pushState({}, '', `/#/designs/${item.id}`);
  render(<App />);
  expect(within(screen.getByRole('article')).getByRole('heading', { level: 1 })).toHaveTextContent(item.title);
});
