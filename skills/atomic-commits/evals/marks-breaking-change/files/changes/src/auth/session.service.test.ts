import { describe, expect, it } from 'vitest';
import { createSession } from './session.service.js';

describe('createSession', () => {
  it('returns an access token, its lifetime and the user', () => {
    const session = createSession('ana@example.com', 'correct-horse');
    expect(session).toEqual({
      accessToken: expect.any(String),
      expiresIn: 3600,
      user: { id: 1, email: 'ana@example.com' },
    });
  });

  it('returns null when the password is wrong', () => {
    expect(createSession('ana@example.com', 'nope')).toBeNull();
  });
});
