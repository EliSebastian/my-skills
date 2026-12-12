# blog-api

REST API for the blog.

## Run it

```bash
npm install
cp .env.example .env
npm run dev
```

## Endpoints

| Method | Path | What it does |
|---|---|---|
| `POST` | `/auth/login` | Returns a session token |
| `GET` | `/posts` | Lists the posts |
| `GET` | `/posts/:id` | Returns one post |

## Branches

`main` is what is deployed. Work is integrated in `dev` first.
