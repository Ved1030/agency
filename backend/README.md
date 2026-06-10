# VPVM Agency — Backend API

Production-grade Node.js/Express/TypeScript backend with MongoDB, JWT auth, layered architecture, and comprehensive API endpoints.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Runtime | Node.js |
| Framework | Express 5 |
| Language | TypeScript |
| Database | MongoDB + Mongoose ODM |
| Auth | JWT + Refresh Tokens (cookie-based) |
| Validation | Zod |
| Logging | Winston |
| Security | Helmet, CORS, Rate Limiting, bcryptjs |
| Dev | ts-node, nodemon |

## Architecture

```
Controller → Service → Repository → Database
```

- **Controllers** handle HTTP request/response only
- **Services** contain business logic
- **Repositories** handle database operations
- **Models** define Mongoose schemas
- **Middleware** handles auth, validation, errors, rate limiting

## Folder Structure

```
backend/
├── src/
│   ├── config/         # DB, env, logger config
│   ├── constants/      # HTTP status codes, enums
│   ├── controllers/    # Route handlers
│   ├── jobs/           # Background jobs (placeholder)
│   ├── middleware/      # Auth, admin, error, validate, rateLimit
│   ├── models/         # Mongoose schemas
│   ├── repositories/   # Database access layer
│   ├── routes/         # Express route definitions
│   ├── services/       # Business logic layer
│   ├── socket/         # WebSocket (placeholder)
│   ├── types/          # TypeScript interfaces
│   ├── utils/          # ApiError, ApiResponse, asyncHandler
│   ├── validations/    # Zod schemas
│   ├── app.ts          # Express app setup
│   └── server.ts       # Entry point
├── logs/               # Winston log output
├── .env.example        # Environment variables template
├── nodemon.json        # Dev server config
├── package.json
└── tsconfig.json
```

## Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/vpvm` |
| `JWT_SECRET` | Access token secret | (required) |
| `JWT_REFRESH_SECRET` | Refresh token secret | (required) |
| `JWT_EXPIRES_IN` | Access token expiry | `15m` |
| `JWT_REFRESH_EXPIRES_IN` | Refresh token expiry | `7d` |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:3000` |

## Installation

```bash
cd backend
npm install
```

## Running

```bash
# Development (with hot reload)
npm run dev

# Build
npm run build

# Production
npm start

# Type check
npm run typecheck
```

## API Endpoints

### Authentication

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register new user |
| POST | `/api/auth/login` | No | Login |
| POST | `/api/auth/logout` | Yes | Logout |
| POST | `/api/auth/refresh-token` | Cookie | Refresh access token |
| GET | `/api/auth/me` | Yes | Get current user |

### Contacts

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/contact` | No | Submit contact form |
| GET | `/api/contact` | Admin | List all contacts |
| DELETE | `/api/contact/:id` | Admin | Delete contact |

### Leads

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/leads` | Admin | Create lead |
| GET | `/api/leads` | Admin | List all leads |
| PATCH | `/api/leads/:id` | Admin | Update lead |
| DELETE | `/api/leads/:id` | Admin | Delete lead |

### Projects

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/projects` | Admin/Dev | Create project |
| GET | `/api/projects` | Yes | List all projects |
| GET | `/api/projects/:id` | Yes | Get project by ID |
| PATCH | `/api/projects/:id` | Admin/Dev | Update project |
| DELETE | `/api/projects/:id` | Admin | Delete project |

### Blogs

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/blogs` | Admin | Create blog |
| GET | `/api/blogs` | No | List blogs (`?published=true` for published only) |
| PATCH | `/api/blogs/:id` | Admin | Update blog |
| DELETE | `/api/blogs/:id` | Admin | Delete blog |

### Clients

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/clients` | Admin | Create client |
| GET | `/api/clients` | Admin | List all clients |
| PATCH | `/api/clients/:id` | Admin | Update client |
| DELETE | `/api/clients/:id` | Admin | Delete client |

### Health

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/health` | No | Health check |

## Roles

- `admin` — Full access to all resources
- `client` — Can view projects
- `developer` — Can create/update projects

## Database Models

- **User** — Authentication and role management
- **Lead** — Sales leads pipeline
- **Contact** — Website contact form submissions
- **Project** — Client projects with status/priority tracking
- **Client** — Client profile linked to User
- **Blog** — Blog posts with publishing workflow
- **Service** — Agency services offering
- **Testimonial** — Client testimonials

## Security Features

- JWT access tokens (short-lived) + refresh tokens (long-lived, httpOnly cookies)
- Password hashing with bcryptjs (12 salt rounds)
- Helmet security headers
- CORS whitelist
- Rate limiting (general, auth, contact endpoints)
- Input validation via Zod
- No sensitive data in JSON responses (password, refreshToken excluded)

## Response Format

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 42,
    "totalPages": 5
  }
}
```

## Error Format

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    { "field": "email", "message": "Invalid email format" }
  ]
}
```
