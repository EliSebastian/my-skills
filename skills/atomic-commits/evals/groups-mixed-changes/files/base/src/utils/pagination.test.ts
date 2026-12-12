import { describe, expect, it } from 'vitest';
import { paginate } from './pagination.js';

describe('paginate', () => {
  it('returns the items of the requested page', () => {
    expect(paginate([1, 2, 3, 4], 2, 2).items).toEqual([3, 4]);
  });
});
