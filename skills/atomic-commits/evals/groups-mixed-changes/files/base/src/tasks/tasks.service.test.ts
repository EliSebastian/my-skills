import { describe, expect, it } from 'vitest';
import { createTask, listTasks } from './tasks.service.js';

describe('tasks service', () => {
  it('creates a task that is not done', () => {
    expect(createTask('write the report')).toMatchObject({ title: 'write the report', done: false });
  });

  it('lists the created tasks', () => {
    expect(listTasks(1, 20).items.length).toBeGreaterThan(0);
  });
});
