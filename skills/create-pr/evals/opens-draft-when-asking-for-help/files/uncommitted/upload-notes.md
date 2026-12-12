# upload retries: what I tried

- attempts = 4 but it never gets past the 2nd one
- storage answers 503 on the first two tries when I throttle it locally
- backoff looks right (200ms, 400ms...)
