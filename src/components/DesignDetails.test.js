import { render, screen } from '@testing-library/react';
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

test.each(projects.map((item) => [item.title, item]))('project "%s" has its own page', (_title, item) => {
  window.history.pushState({}, '', `/#/work/${item.id}`);
  render(<MemoryRouter><DesignDetails /></MemoryRouter>);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(item.title);
  item.links.forEach((link) => {
    expect(screen.getByRole('link', { name: new RegExp(link.label) })).toHaveAttribute('href', link.url);
  });
});
