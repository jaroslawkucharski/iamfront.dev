import type { CollectionEntry } from 'astro:content';
import { describe, expect, it } from 'vitest';

import { sortProjects } from '@helpers/projects/sortProjects';

type Project = CollectionEntry<'projects'>['data'];

const project = (overrides: Partial<Project> = {}): Project => ({
  id: 'project',
  name: 'Project',
  locale: 'en',
  types: ['commercial'],
  stack: [],
  links: { live: undefined, repo: undefined },
  summary: '',
  star: { situation: '', task: '', action: '', result: '' },
  gallery: [],
  ...overrides,
});

describe('sortProjects', () => {
  it('sorts active projects before archived', () => {
    const archived = project({ id: 'archived', archived: true });
    const active = project({ id: 'active' });

    const result = sortProjects([archived, active]);

    expect(result[0].id).toBe('active');
    expect(result[1].id).toBe('archived');
  });

  it('sorts by end date descending', () => {
    const older = project({ id: 'older', end: '2022-01' });
    const newer = project({ id: 'newer', end: '2024-06' });

    const result = sortProjects([older, newer]);

    expect(result[0].id).toBe('newer');
    expect(result[1].id).toBe('older');
  });

  it('treats ongoing projects (no end date) as most recent', () => {
    const finished = project({ id: 'finished', end: '2024-01' });
    const ongoing = project({ id: 'ongoing' });

    const result = sortProjects([finished, ongoing]);

    expect(result[0].id).toBe('ongoing');
  });

  it('sorts by start date descending when end dates are equal', () => {
    const earlier = project({ id: 'earlier', end: '2024-01', start: '2022-01' });
    const later = project({ id: 'later', end: '2024-01', start: '2023-06' });

    const result = sortProjects([earlier, later]);

    expect(result[0].id).toBe('later');
  });

  it('archived projects are sorted among themselves by end date', () => {
    const oldArchived = project({ id: 'old', archived: true, end: '2020-01' });
    const newArchived = project({ id: 'new', archived: true, end: '2023-01' });

    const result = sortProjects([oldArchived, newArchived]);

    expect(result[0].id).toBe('new');
  });

  it('does not mutate the original array', () => {
    const projects = [project({ id: 'b', end: '2022-01' }), project({ id: 'a', end: '2024-01' })];
    const original = [...projects];

    sortProjects(projects);

    expect(projects).toEqual(original);
  });
});
