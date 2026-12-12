# API

## POST /users/session

Signs a user in.

Request:

```json
{ "email": "ana@example.com", "password": "correct-horse" }
```

Response `201`:

```json
{ "token": "0b0f6d3e-6f0c-4f6e-9a55-2f1f4d6f8f11", "userId": 1 }
```

Response `401`:

```json
{ "message": "Invalid credentials" }
```
