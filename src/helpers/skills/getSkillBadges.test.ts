import { describe, expect, it } from 'vitest';

import { getSkillBadges } from '@helpers/skills/getSkillBadges';
import type { Project } from '@typings/content';

const project = (stack: string[]): Project => ({
  id: 'p',
  name: 'P',
  types: ['commercial'],
  stack,
  links: {},
  summary: '',
  star: { situation: '', task: '', action: '', result: '' },
  gallery: [],
});

const projects = [project(['React', 'TypeScript']), project(['React']), project(['Vue'])];

describe('getSkillBadges', () => {
  it('returns a badge for each skill', () => {
    const badges = getSkillBadges(['React', 'Vue'], projects, 'en');

    expect(badges).toHaveLength(2);
    expect(badges[0].label).toBe('React');
    expect(badges[1].label).toBe('Vue');
  });

  it('returns badge without href when no projects use the skill', () => {
    const badges = getSkillBadges(['Angular'], projects, 'en');

    expect(badges[0].href).toBeUndefined();
    expect(badges[0].label).toBe('Angular');
  });

  it('returns badge with href linking to filtered projects page', () => {
    const badges = getSkillBadges(['React'], projects, 'en');

    expect(badges[0].href).toContain('/projects/');
    expect(badges[0].href).toContain('skills=React');
  });

  it('includes project count in title and hint', () => {
    const badges = getSkillBadges(['React'], projects, 'en');

    expect(badges[0].title).toContain('React');
    expect(badges[0].hint).toBeTruthy();
  });

  it('uses correct locale for project count plural forms', () => {
    const enBadges = getSkillBadges(['Vue'], projects, 'en');
    const plBadges = getSkillBadges(['Vue'], projects, 'pl');

    expect(enBadges[0].hint).toContain('1');
    expect(plBadges[0].hint).toContain('1');
  });

  it('returns locale-prefixed href for pl locale', () => {
    const badges = getSkillBadges(['React'], projects, 'pl');

    expect(badges[0].href).toContain('/pl/');
  });

  it('returns empty array for empty skills list', () => {
    const badges = getSkillBadges([], projects, 'en');

    expect(badges).toHaveLength(0);
  });
});
