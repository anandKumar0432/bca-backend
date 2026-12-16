# backend

Bright Future Admission API built with Bun, Express, and MongoDB.

## Setup

1. Install dependencies:
```bash
bun install
```

2. Copy `.env.example` to `.env` and configure:
- `MONGODB_URI`
- `JWT_SECRET`
- `PORT` (optional, defaults to `8000`)
- `NODE_ENV` (optional)
- `CLIENT_URL` (frontend origin)

3. Start the server:
```bash
bun run dev
```

Run type checking with:

```bash
bun run typecheck
```
