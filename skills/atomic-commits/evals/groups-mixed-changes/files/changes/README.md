# Tasks API

A small REST API to manage tasks.

## Getting started

```bash
npm install
npm run build
npm start
```

The API listens on port 3000.

## Endpoints

- `GET /tasks?page=1&pageSize=20` lists the tasks, one page at a time.
- `POST /tasks` creates a task.

## Running the tests

```bash
npm test
```

The tests run with Vitest. To run one file, pass its path: `npx vitest run src/utils/pagination.test.ts`.
