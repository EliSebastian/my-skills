import { describe, expect, it } from 'vitest';
import { createTag, listTags } from './tags.service.js';

describe('tags service', () => {
  it('creates a tag', () => {
    expect(createTag('urgent')).toMatchObject({ name: 'urgent' });
  });

  it('returns the existing tag when the name is taken', () => {
    const first = createTag('home');
    expect(createTag('home')).toBe(first);
    expect(listTags().filter((tag) => tag.name === 'home')).toHaveLength(1);
  });
});
