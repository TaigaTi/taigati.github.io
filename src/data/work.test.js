import work, { latestWork } from './work';

const ongoing = (item) => item.startDate && !item.endDate;
const undated = (item) => !item.startDate;
const endMonth = (item) => (item.endDate.includes('-') ? item.endDate : `${item.endDate}-12`);

test('latestWork holds every work item once', () => {
  expect(latestWork).toHaveLength(work.length);
  expect(new Set(latestWork)).toEqual(new Set(work));
});

test('latestWork lists ongoing work first, then by end date, then undated work', () => {
  const rank = (item) => (ongoing(item) ? 0 : undated(item) ? 2 : 1);
  const ranks = latestWork.map(rank);
  expect(ranks).toEqual([...ranks].sort());

  const ended = latestWork.filter((item) => rank(item) === 1).map(endMonth);
  expect(ended).toEqual([...ended].sort().reverse());
});
