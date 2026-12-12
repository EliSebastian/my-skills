import { describe, expect, it } from 'vitest';
import { paginate } from './pagination.js';

describe('paginate', () => {
  it('returns the items of the requested page', () => {
    expect(paginate([1, 2, 3, 4], 2, 2).items).toEqual([3, 4]);
  });

  it('counts the last page when it is not full', () => {
    expect(paginate([1, 2, 3, 4, 5], 1, 2).totalPages).toBe(3);
  });
});
