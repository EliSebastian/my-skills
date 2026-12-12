import { describe, expect, it } from 'vitest';
import { createSession } from './session.service.js';

describe('createSession', () => {
  it('returns a token and the user id', () => {
    const session = createSession('ana@example.com', 'correct-horse');
    expect(session).toEqual({ token: expect.any(String), userId: 1 });
  });

  it('returns null when the password is wrong', () => {
    expect(createSession('ana@example.com', 'nope')).toBeNull();
  });
});
