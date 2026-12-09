import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from './Home';
import { latestWork } from '../data/work';

function renderHome() {
  render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  );
}

test('case studies come straight after the hero, and experience comes before education', () => {
  renderHome();
  const sections = screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent);
  expect(sections).toEqual(['Case Studies', 'Who Am I?', 'Experience', 'Education', 'Skills & Tools', 'Awards', 'Certificates']);
});

test('the case studies section shows the three newest case studies and links to all of them', () => {
  renderHome();
  const section = screen.getByRole('heading', { level: 2, name: 'Case Studies' }).closest('section');
  const newestCaseStudies = latestWork.filter((item) => item.type === 'case-study').slice(0, 3).map((item) => item.title);

  const shown = within(section).getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent);
  expect(shown).toEqual(newestCaseStudies);
  expect(within(section).getByRole('link', { name: 'View All' })).toHaveAttribute('href', '/work?filter=case-studies');
});
