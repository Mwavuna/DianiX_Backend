# IPAM Backend

A production-ready REST API for IP address management built with Node.js, TypeScript, Express, PostgreSQL, Drizzle ORM, Zod, and dotenv.

## Features

- CRUD for IP addresses
- Filtering by status
- Search by IP, owner name, or SYN number
- Validation with Zod
- Centralized error handling
- Rate limiting, CORS, and Helmet
- PostgreSQL enum-based schema

## Setup

1. Copy [.env.example](.env.example) to .env and update the database URL.
2. Install dependencies:
   - pnpm install
3. Start PostgreSQL and create the database `ipam`.
4. Run migrations:
   - pnpm db:migrate
5. Start the development server:
   - pnpm dev

## API Endpoints

- GET /health
- GET /ips
- GET /ips/:id
- POST /ips
- PATCH /ips/:id
- DELETE /ips/:id
- GET /ips/status/assigned
- GET /ips/status/unassigned
- GET /ips/search?q=term

## Example Requests

### Create an IP

```http
POST /ips
Content-Type: application/json

{
  "ipAddress": "192.168.1.10",
  "status": "ASSIGNED",
  "ownerName": "Alice",
  "synNumber": "SYN-001",
  "notes": "Primary workstation"
}
```

### Update an IP

```http
PATCH /ips/:id
Content-Type: application/json

{
  "status": "UNASSIGNED",
  "ownerName": "Bob"
}
```

### Search IPs

```http
GET /ips/search?q=alice
```
