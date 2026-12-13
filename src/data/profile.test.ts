import { describe, expect, it } from 'vitest';
import { profile } from './profile';
import { isTodo, otherLang, routeFor } from './i18n';

function leaves(v: unknown, out: { en: string; vi: string }[] = []) {
  if (Array.isArray(v)) v.forEach((x) => leaves(x, out));
  else if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>;
    if (typeof o.en === 'string' && typeof o.vi === 'string' && Object.keys(o).length === 2) out.push(o as { en: string; vi: string });
    else Object.values(o).forEach((x) => leaves(x, out));
  }
  return out;
}

describe('profile', () => {
  it('has non-empty en and vi for every localized string', () => {
    const all = leaves(profile);
    expect(all.length).toBeGreaterThan(40);
    for (const l of all) {
      expect(l.en.trim()).not.toBe('');
      expect(l.vi.trim()).not.toBe('');
    }
  });
  it('has the six skill groups in order', () => {
    expect(profile.skills.map((s) => s.group.en)).toEqual([
      'Backend', 'Data & Messaging', 'Frontend', 'Cloud & DevOps', 'Testing', 'AI-assisted dev',
    ]);
  });
  it('has 2 roles with 7 and 2 bullets', () => {
    const roles = profile.experience[0]!.roles;
    expect(roles).toHaveLength(2);
    expect(roles.map((r) => r.bullets.length)).toEqual([7, 2]);
  });
  it('hides phone by default', () => expect(profile.person.showPhone).toBe(false));
  it('helpers', () => {
    expect(isTodo(' TODO: x')).toBe(true);
    expect(isTodo('x')).toBe(false);
    expect(otherLang('en')).toBe('vi');
    expect(routeFor('vi')).toBe('/vi/');
  });
});
