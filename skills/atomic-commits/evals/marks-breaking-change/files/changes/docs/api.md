# API

## POST /users/session

Signs a user in.

Request:

```json
{ "email": "ana@example.com", "password": "correct-horse" }
```

Response `201`:

```json
{
  "accessToken": "0b0f6d3e-6f0c-4f6e-9a55-2f1f4d6f8f11",
  "expiresIn": 3600,
  "user": { "id": 1, "email": "ana@example.com" }
}
```

`expiresIn` is the lifetime of the token in seconds.

Response `401`:

```json
{ "message": "Invalid credentials" }
```
