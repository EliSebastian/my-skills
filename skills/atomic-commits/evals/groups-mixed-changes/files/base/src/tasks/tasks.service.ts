import { paginate, type Page } from '../utils/pagination.js';

export interface Task {
  id: number;
  title: string;
  done: boolean;
}

const tasks: Task[] = [];

export function listTasks(page: number, pageSize: number): Page<Task> {
  return paginate(tasks, page, pageSize);
}

export function createTask(title: string): Task {
  const task = { id: tasks.length + 1, title, done: false };
  tasks.push(task);
  return task;
}
