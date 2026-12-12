import { describe, expect, it, vi } from 'vitest';
import { sendAll } from './email.service.js';

describe('sendAll', () => {
  it('sends every email and returns how many were sent', async () => {
    const send = vi.fn().mockResolvedValue(undefined);
    const emails = [
      { to: 'ana@example.com', subject: 'Hi', body: 'Hello Ana' },
      { to: 'luis@example.com', subject: 'Hi', body: 'Hello Luis' },
    ];
    expect(await sendAll(emails, send)).toBe(2);
    expect(send).toHaveBeenCalledTimes(2);
  });
});
