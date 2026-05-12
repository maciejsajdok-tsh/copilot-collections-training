# Project Setup & Infrastructure - Implementation Plan

## Task Details

| Field            | Value                                                                 |
| ---------------- | --------------------------------------------------------------------- |
| Jira ID          | KAN-16                                                                |
| Title            | Project Setup & Infrastructure                                        |
| Description      | Scaffold the monorepo, configure tooling, define database schema, and build authentication infrastructure for the MVP Work-Log Application |
| Priority         | Critical                                                              |
| Related Research | [jira-tasks.md](./jira-tasks.md), [extracted-tasks.md](./extracted-tasks.md) |

## Proposed Solution

A monorepo with two top-level directories (`backend/` and `frontend/`) managed by a root `package.json` that orchestrates both projects with a single `npm run dev` command.

**Backend** — Node.js + Express + TypeScript with a modular/vertical-slice architecture. Each domain (auth, health) gets its own directory under `src/`. Prisma ORM handles SQLite access. Authentication uses stateless JWT access tokens with bcrypt password hashing.

**Frontend** — React + Vite + TypeScript scaffolded from the standard Vite template. Configured with a dev proxy to the backend API to avoid CORS issues during development.

**Tooling** — ESLint + Prettier shared across both projects via root configuration. A single `npm run dev` command at the root uses `concurrently` to start both servers.

```
copilot-collections-training/
+-- backend/
¦   +-- src/
¦   ¦   +-- app.ts
¦   ¦   +-- server.ts
¦   ¦   +-- config/
¦   ¦   +-- shared/
¦   ¦   ¦   +-- middleware/
¦   ¦   ¦   +-- types/
¦   ¦   +-- auth/
¦   ¦   +-- health/
¦   +-- prisma/
¦   ¦   +-- schema.prisma
¦   ¦   +-- seed.ts
¦   +-- package.json
¦   +-- tsconfig.json
¦   +-- .env.example
+-- frontend/
¦   +-- src/
¦   +-- index.html
¦   +-- package.json
¦   +-- tsconfig.json
¦   +-- vite.config.ts
+-- package.json          ? root orchestrator
+-- .gitignore
+-- .prettierrc
+-- .editorconfig
+-- README.md
```

**Database schema** (4 models):

```
User --< Project --< Task --< Comment
  ¦                    ¦
  +--------------------+ (assignee)
```

- `User` ? owns projects, is assigned to tasks, authors comments
- `Project` ? contains tasks, owned by a user
- `Task` ? belongs to a project, optionally assigned to a user, has comments
- `Comment` ? belongs to a task, authored by a user

Cascade deletes: Project?Tasks?Comments. Task assignee set to null on user deletion.

**Auth flow**:
1. `POST /api/auth/register` — validate input, hash password with bcrypt (cost 12), create user, return JWT
2. `POST /api/auth/login` — validate credentials, compare password hash, return JWT
3. `GET /api/auth/me` — return current user profile derived from token
4. Auth middleware on all `/api/*` routes (except register, login, health) extracts Bearer token, verifies signature + expiry, attaches user to request

**Token strategy**: Access token with 24h expiry, HS256 signing. No refresh tokens in MVP — documented as a future improvement.

## Current Implementation Analysis

### Already Implemented

This is a greenfield project. No code exists. The workspace contains only `specifications/` with task documentation.

### To Be Modified

No existing code to modify.

### To Be Created

- Root monorepo config — `package.json`, `.gitignore`, `.prettierrc`, `.editorconfig`, `README.md`
- Backend project — Express + TypeScript application with modular structure
- Frontend project — React + Vite + TypeScript application
- ESLint configuration — for both backend and frontend
- Prisma schema — User, Project, Task, Comment models with relations
- Database migration — initial migration from schema
- Seed script — development data for all models
- Auth module — register, login, me endpoints with JWT and bcrypt
- Auth middleware — token validation for protected routes
- Error handling middleware — standardised error responses
- Health check endpoint — `GET /health`

## Open Questions

| #   | Question                                                    | Answer                                                                                     | Status       |
| --- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------ |
| 1   | Should refresh tokens be implemented for MVP?               | No. Access token with 24h expiry. Re-login on expiry. Documented as future improvement.    | ? Resolved  |
| 2   | Should the User model include a `name` field?               | Yes. Needed for comment display ("author name") and assignee display in later epics.        | ? Resolved  |
| 3   | What ID strategy for SQLite?                                | Use `cuid()` — Prisma-native, non-sequential, URL-safe. No native UUID needed.             | ? Resolved  |
| 4   | How to handle status/priority enums in SQLite?              | Store as String in Prisma. Validate at application level with zod. SQLite has no ENUM type. | ? Resolved  |
| 5   | Should the project have a `description` field?              | No. Jira stories only mention project `name`. Keep scope minimal.                          | ? Resolved  |

## Technical Context

Project conventions, coding standards, and patterns discovered during planning. Downstream agents MUST read this section instead of re-discovering the same context.

### Project Instructions

- No `.instructions.md` files exist yet. This is a greenfield project. Conventions are established by this plan.

### Architecture & Patterns

- **Monorepo**: Root `package.json` orchestrates `backend/` and `frontend/` workspaces via `concurrently`
- **Backend architecture**: Vertical slice / modular — each domain (auth, health, and future: projects, tasks, comments) has its own directory under `src/` containing controller, service, types, and tests
- **Layering**: Controller (HTTP) ? Service (business logic) ? Prisma Client (data access)
- **Naming conventions**:
  - Files: `kebab-case` (e.g., `auth.controller.ts`, `error-handler.middleware.ts`)
  - Directories: `kebab-case` (e.g., `shared/middleware/`)
  - Classes/Interfaces: `PascalCase`
  - Functions/variables: `camelCase`
  - Environment variables: `UPPER_SNAKE_CASE`
- **API path prefix**: All API routes under `/api/` (e.g., `/api/auth/login`, `/api/projects`)
- **Frontend**: Standard Vite React-TS structure. Feature-based organisation to be established in later epics.

### Tech Stack

- **Runtime**: Node.js (LTS)
- **Backend framework**: Express 4.x + TypeScript 5.x
- **Frontend framework**: React 18+ + Vite 5+ + TypeScript 5.x
- **ORM**: Prisma (latest) with SQLite provider
- **Auth**: `jsonwebtoken` for JWT, `bcryptjs` for password hashing
- **Validation**: `zod` for request body/query validation
- **Dev tools**: `tsx` for TypeScript execution (dev), `concurrently` for running both projects
- **Package manager**: npm

### Code Style & Standards

- **Formatter**: Prettier (shared root config) — single quotes, trailing commas, 2-space indent, 100 print width
- **Linter**: ESLint with TypeScript plugin — per-project config extending a shared base
- **Import conventions**: Relative imports within a module, path aliases not required for MVP
- **Error handling**: Centralised error-handler middleware catches all errors. Controllers throw typed errors, middleware maps them to standard JSON responses with `statusCode`, `error`, `message`, `details` fields
- **Validation**: zod schemas defined in controller files or co-located `*.types.ts` files. Validated in controller before passing to service.

### Testing Patterns

- **Test framework**: Vitest (fast, TypeScript-native, compatible with both backend and frontend)
- **Backend tests**: Integration tests using `supertest` against the Express app. Unit tests for service logic.
- **Test file naming**: `*.test.ts` co-located in `tests/` directory within each module or in project-level `tests/`
- **Test commands**: `npm test` in each project, `npm test` at root runs all
- **Mocking**: Vitest built-in mocking for unit tests. Real SQLite test database for integration tests.

### Database Patterns

- **ORM**: Prisma with SQLite provider
- **Schema location**: `backend/prisma/schema.prisma`
- **ID strategy**: `String @id @default(cuid())` — non-sequential, URL-safe
- **Timestamps**: Every model has `createdAt DateTime @default(now())` and `updatedAt DateTime @updatedAt`
- **Enums**: Stored as `String` with application-level zod validation (SQLite limitation)
- **Migrations**: `npx prisma migrate dev` for development, migration files committed to git
- **Client generation**: `npx prisma generate` after schema changes
- **Seed**: `backend/prisma/seed.ts` executed via `npx prisma db seed`

### Additional Context

- **CORS**: Backend configures `cors` middleware allowing the frontend dev server origin (`http://localhost:5173`)
- **Environment variables**: Loaded from `.env` file. `.env.example` committed with placeholder values. `.env` in `.gitignore`.
- **Port conventions**: Backend on `3000`, Frontend on `5173` (Vite default)
- **Frontend proxy**: Vite `server.proxy` forwards `/api` requests to `http://localhost:3000` during development

## Implementation Plan

### Phase 1: Root Monorepo Setup

#### Task 1.1 - [CREATE] Root package.json

**Description**: Create the root `package.json` that orchestrates both backend and frontend projects. Install `concurrently` as a dev dependency for running both projects with a single command.

**Definition of Done**:

- [ ] `package.json` exists at the project root with `"private": true`
- [ ] `concurrently` is listed as a devDependency
- [ ] `npm run dev` script is defined to run both backend and frontend dev servers concurrently
- [ ] `npm run lint` script is defined to run linting in both projects
- [ ] `npm run test` script is defined to run tests in both projects

#### Task 1.2 - [CREATE] Root configuration files

**Description**: Create `.gitignore`, `.editorconfig`, `.prettierrc`, and `README.md` at the project root to establish shared conventions.

**Definition of Done**:

- [ ] `.gitignore` ignores `node_modules/`, `dist/`, `.env`, `*.db`, and IDE-specific files
- [ ] `.editorconfig` specifies UTF-8, LF line endings, 2-space indent, trim trailing whitespace
- [ ] `.prettierrc` specifies: single quotes, trailing commas (all), 2-space tabs, 100 print width, semicolons
- [ ] `README.md` documents project overview, tech stack, setup instructions (`npm install`, `npm run dev`), and project structure

### Phase 2: Backend Scaffolding (KAN-17)

#### Task 2.1 - [CREATE] Backend package.json and TypeScript config

**Description**: Initialise the backend Node.js project with TypeScript. Install core dependencies: `express`, `cors`, `dotenv` and dev dependencies: `typescript`, `tsx`, `@types/express`, `@types/cors`, `vitest`, `supertest`, `@types/supertest`.

**Definition of Done**:

- [ ] `backend/package.json` exists with all required dependencies
- [ ] `backend/tsconfig.json` is configured with `strict: true`, `ESNext` module, `outDir: "./dist"`, `rootDir: "./src"`
- [ ] `npm run dev` script uses `tsx watch src/server.ts` for hot-reload development
- [ ] `npm run build` script runs `tsc`
- [ ] `npm run test` script runs `vitest`

#### Task 2.2 - [CREATE] Environment configuration

**Description**: Create the environment variable configuration module and `.env.example` file.

**Definition of Done**:

- [x] `backend/.env.example` exists with placeholders for `PORT`, `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CORS_ORIGIN`
- [ ] `backend/src/config/env.ts` loads and validates environment variables using `zod`, exporting a typed `env` object
- [ ] Missing required environment variables cause the application to fail fast at startup with a clear error message

#### Task 2.3 - [CREATE] Express application setup

**Description**: Create the Express application with core middleware (JSON parsing, CORS, error handling) and the HTTP server entry point.

**Definition of Done**:

- [ ] `backend/src/app.ts` creates and exports the Express app with `json()` body parser and `cors()` middleware
- [ ] `backend/src/server.ts` imports the app and starts an HTTP server on the configured port, logging the URL on startup
- [ ] `backend/src/shared/middleware/error-handler.middleware.ts` catches all unhandled errors and returns a standardised JSON error response (`{ statusCode, error, message, details }`)
- [ ] Error handler does not expose stack traces when `NODE_ENV=production`

#### Task 2.4 - [CREATE] Health check endpoint

**Description**: Create a `GET /health` endpoint that returns `200 { "status": "ok" }`. This endpoint is placed before auth middleware and requires no authentication.

**Definition of Done**:

- [ ] `backend/src/health/health.controller.ts` registers `GET /health` on the Express app
- [ ] Endpoint returns `200` with `{ "status": "ok" }` response body
- [ ] Health endpoint is accessible without authentication

#### Task 2.5 - [CREATE] Backend integration test for health endpoint

**Description**: Create the first integration test to verify the backend server starts and the health endpoint works. This validates the entire scaffolding.

**Definition of Done**:

- [ ] `backend/src/health/health.test.ts` exists and tests `GET /health` returns 200 with `{ "status": "ok" }`
- [ ] Test uses `supertest` against the Express app (not a running server)
- [ ] `npm test` in the `backend/` directory passes

### Phase 3: Frontend Scaffolding (KAN-17)

#### Task 3.1 - [CREATE] Vite React TypeScript project

**Description**: Scaffold the frontend project using the Vite React-TS template. Configure the Vite dev server to proxy `/api` requests to the backend.

**Definition of Done**:

- [ ] `frontend/` directory contains a working Vite React-TS project (generated via `npm create vite@latest`)
- [ ] `frontend/vite.config.ts` configures `server.proxy` to forward `/api` requests to `http://localhost:3000`
- [ ] `frontend/.env.example` exists (can be empty or contain `VITE_API_URL` placeholder)
- [ ] `npm run dev` in `frontend/` starts the Vite dev server on port 5173
- [ ] `npm run build` in `frontend/` produces a production build in `dist/`

#### Task 3.2 - [CREATE] Frontend ESLint configuration

**Description**: Configure ESLint for the frontend project with TypeScript and React rules. The Vite template may include a base config — extend it with Prettier integration.

**Definition of Done**:

- [ ] ESLint config in `frontend/` includes TypeScript and React plugins
- [ ] `eslint-config-prettier` is installed to disable formatting rules that conflict with Prettier
- [ ] `npm run lint` in `frontend/` runs ESLint and passes on the scaffolded code

### Phase 4: Linting, Formatting & Dev Scripts (KAN-17)

#### Task 4.1 - [CREATE] Backend ESLint configuration

**Description**: Configure ESLint for the backend project with TypeScript rules and Prettier integration.

**Definition of Done**:

- [ ] ESLint config in `backend/` includes `@typescript-eslint/eslint-plugin` and `@typescript-eslint/parser`
- [ ] `eslint-config-prettier` is installed to disable formatting rules that conflict with Prettier
- [ ] `npm run lint` in `backend/` runs ESLint and passes on the scaffolded code

#### Task 4.2 - [CREATE] Verify single-command dev startup

**Description**: Verify that `npm run dev` from the project root starts both backend and frontend dev servers concurrently. Verify `npm run lint` and `npm run test` work from root.

**Definition of Done**:

- [ ] Running `npm install` at the project root installs dependencies for root, backend, and frontend (using npm workspaces or a `postinstall` script)
- [ ] Running `npm run dev` at the project root starts both servers — backend on port 3000, frontend on port 5173
- [ ] Running `npm run lint` at the project root runs linting for both projects
- [ ] Running `npm run test` at the project root runs tests for both projects
- [ ] Both servers are accessible and functional (health endpoint returns 200, Vite serves the React app)

### Phase 5: Database Schema & Migrations (KAN-18)

#### Task 5.1 - [CREATE] Prisma setup and schema

**Description**: Install Prisma, initialise it with the SQLite provider, and define the data models for User, Project, Task, and Comment with all relationships.

**Prisma schema**:

```prisma
datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String
  name      String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  projects      Project[]
  assignedTasks Task[]    @relation("TaskAssignee")
  comments      Comment[]
}

model Project {
  id        String   @id @default(cuid())
  name      String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  ownerId   String
  owner     User     @relation(fields: [ownerId], references: [id])

  tasks Task[]
}

model Task {
  id          String   @id @default(cuid())
  title       String
  description String?
  status      String   @default("TODO")
  priority    String   @default("MEDIUM")
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  projectId   String
  project     Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)
  assigneeId  String?
  assignee    User?    @relation("TaskAssignee", fields: [assigneeId], references: [id], onDelete: SetNull)

  comments Comment[]
}

model Comment {
  id        String   @id @default(cuid())
  content   String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  taskId    String
  task      Task     @relation(fields: [taskId], references: [id], onDelete: Cascade)
  authorId  String
  author    User     @relation(fields: [authorId], references: [id])
}
```

**Definition of Done**:

  - [x] `prisma` and `@prisma/client` are installed in the backend project
  - [x] `backend/prisma/schema.prisma` defines the `User`, `Project`, `Task`, and `Comment` models with all fields and relationships as specified above
  - [x] `User.email` has a `@unique` constraint
  - [x] `Project.tasks` cascade deletes when a project is deleted
  - [x] `Task.comments` cascade deletes when a task is deleted
  - [x] `Task.assignee` is set to null when the assigned user is deleted (`onDelete: SetNull`)
  - [x] All models have `id` (cuid), `createdAt`, and `updatedAt` fields

**Description**: Generate and apply the initial database migration. Verify the SQLite database file is created and usable.

**Definition of Done**:

  - [x] Running `npx prisma migrate dev --name init` in `backend/` generates a migration in `backend/prisma/migrations/`
  - [x] The migration creates all four tables with correct columns, constraints, and indexes
  - [x] The SQLite database file is created at the path specified by `DATABASE_URL` (e.g., `backend/prisma/dev.db`)
  - [x] `npx prisma generate` produces the Prisma Client without errors
  - [x] Migration files are committed to version control (not in `.gitignore`)

**Description**: Create a shared Prisma client instance for use across the application. This avoids creating multiple client instances.

**Definition of Done**:

  - [x] `backend/src/config/database.ts` exports a singleton `PrismaClient` instance
  - [x] The singleton is reused across all modules that need database access

**Description**: Create a seed script that populates the database with development data: sample users, projects, tasks, and comments.

**Definition of Done**:

- [x] `backend/prisma/seed.ts` creates at least 2 users, 2 projects, 4 tasks (varying statuses and priorities), and 2 comments
- [x] Seed script uses bcrypt to hash passwords for seeded users (so they can be used for login testing)
- [x] `package.json` in backend has a `prisma.seed` configuration pointing to the seed script
- [x] Running `npx prisma db seed` in `backend/` executes the seed without errors
- [x] Seed script is idempotent — running it on an empty database works correctly

### Phase 6: Authentication Infrastructure (KAN-19)

#### Task 6.1 - [CREATE] Auth service — password hashing and JWT

**Description**: Implement the authentication service with password hashing (bcryptjs, cost factor 12) and JWT token generation/verification (jsonwebtoken, HS256, 24h expiry).

**Definition of Done**:

- [x] `bcryptjs` and `jsonwebtoken` (with `@types/bcryptjs` and `@types/jsonwebtoken`) are installed
- [x] `backend/src/auth/auth.service.ts` exports functions: `hashPassword(plain)`, `comparePassword(plain, hash)`, `generateToken(userId, email)`, `verifyToken(token)`
- [x] `hashPassword` uses bcrypt with cost factor 12
- [x] `generateToken` creates a JWT with payload `{ sub: userId, email }`, signed with `JWT_SECRET` from env, expiring per `JWT_EXPIRES_IN` from env (default `24h`)
- [x] `verifyToken` validates the token signature and expiry, returning the decoded payload or throwing an error
- [x] Unit tests in `backend/src/auth/auth.service.test.ts` cover: hashing produces different output from input, comparing correct password returns true, comparing wrong password returns false, generating a token returns a string, verifying a valid token returns the payload, verifying an expired/invalid token throws

#### Task 6.2 - [CREATE] Auth middleware

**Description**: Implement Express middleware that validates JWT tokens on protected routes. Extract the Bearer token from the Authorization header, verify it, and attach user info to the request object.

**Definition of Done**:

- [x] `backend/src/shared/middleware/auth.middleware.ts` exports an Express middleware function
- [x] Middleware extracts the token from `Authorization: Bearer <token>` header
- [x] Valid tokens: decoded payload is attached to `req.user` (with `userId` and `email`)
- [x] Missing Authorization header: returns `401 { "statusCode": 401, "error": "Unauthorized", "message": "Authentication token is required" }`
- [x] Invalid or expired token: returns `401 { "statusCode": 401, "error": "Unauthorized", "message": "Invalid or expired token" }`
- [x] `backend/src/shared/types/express.d.ts` augments the Express `Request` interface with an optional `user` property
- [x] Integration test verifies: request without token returns 401, request with invalid token returns 401, request with valid token passes through

#### Task 6.3 - [CREATE] Auth controller — register and login endpoints

**Description**: Implement the registration and login endpoints with input validation using zod.

**Endpoints**:
- `POST /api/auth/register` — body: `{ email, password, name }` ? response: `{ token, user: { id, email, name } }`
- `POST /api/auth/login` — body: `{ email, password }` ? response: `{ token, user: { id, email, name } }`
- `GET /api/auth/me` — (protected) ? response: `{ id, email, name }`

**Definition of Done**:

- [x] `backend/src/auth/auth.controller.ts` registers routes on an Express Router mounted at `/api/auth`
- [x] `backend/src/auth/auth.types.ts` defines zod schemas for register (`email` as valid email, `password` min 8 chars, `name` non-empty string) and login (`email`, `password`) request bodies
- [x] `POST /api/auth/register`: validates input, checks email uniqueness (returns 409 on duplicate), hashes password, creates user, returns 201 with token and user (no password in response)
- [x] `POST /api/auth/login`: validates input, finds user by email (returns 401 on not found), compares password (returns 401 on mismatch), returns 200 with token and user
- [x] `GET /api/auth/me`: protected by auth middleware, returns 200 with current user profile derived from token (no password in response)
- [x] Invalid request bodies return 400 with validation error details
- [x] The password field is **never** included in any API response

#### Task 6.4 - [CREATE] Apply auth middleware to API routes

**Description**: Wire the auth middleware to protect all `/api/*` routes except the public auth endpoints and health check.

**Definition of Done**:

- [x] Auth middleware is applied to all routes under `/api/` **after** registering the public auth routes (`/api/auth/register`, `/api/auth/login`)
- [x] `GET /health` remains accessible without authentication
- [x] `POST /api/auth/register` and `POST /api/auth/login` are accessible without authentication
- [x] `GET /api/auth/me` requires a valid token
- [x] Any future routes added under `/api/` will automatically be protected by the auth middleware

#### Task 6.5 - [CREATE] Auth integration tests

**Description**: Write integration tests for the full auth flow: registration, login, accessing protected routes, and error cases.

**Definition of Done**:

- [x] Test: `POST /api/auth/register` with valid data returns 201 and a JWT token
- [x] Test: `POST /api/auth/register` with duplicate email returns 409
- [x] Test: `POST /api/auth/register` with invalid email format returns 400
- [x] Test: `POST /api/auth/register` with short password (< 8 chars) returns 400
- [x] Test: `POST /api/auth/login` with valid credentials returns 200 and a JWT token
- [x] Test: `POST /api/auth/login` with wrong password returns 401
- [x] Test: `POST /api/auth/login` with non-existent email returns 401
- [x] Test: `GET /api/auth/me` with valid token returns 200 and user profile (no password field)
- [x] Test: `GET /api/auth/me` without token returns 401
- [x] Test: `GET /api/auth/me` with expired/invalid token returns 401
- [x] All auth integration tests pass with `npm test`

### Phase 7: Final Verification

#### Task 7.1 - [REUSE] Full project verification

**Description**: Verify that the entire setup works end-to-end: install, lint, test, and dev startup. Run this as a final smoke test.

**Definition of Done**:

- [ ] `npm install` from root installs all dependencies (root, backend, frontend) without errors
- [ ] `npm run lint` from root passes for both projects with zero warnings
- [ ] `npm run test` from root passes all tests (health endpoint + auth flow)
- [ ] `npm run dev` from root starts both servers — backend serves `/health` on port 3000, frontend serves React app on port 5173
- [ ] `npx prisma migrate dev` in `backend/` applies migrations without errors
- [ ] `npx prisma db seed` in `backend/` seeds development data without errors
- [x] `POST http://localhost:3000/api/auth/register` with `{ "email": "test@test.com", "password": "password123", "name": "Test" }` returns 201 with a token
- [x] `POST http://localhost:3000/api/auth/login` with the same credentials returns 200 with a token
- [x] `GET http://localhost:3000/api/auth/me` with the token in Authorization header returns 200 with user profile

## Security Considerations

- **Password storage**: Passwords are hashed with bcrypt (cost factor 12) before storage. Plain-text passwords are never stored or logged.
- **Password policy**: Minimum 8 characters enforced via zod validation at the API boundary.
- **JWT secret**: Must be a cryptographically random string (minimum 32 characters), stored in the `JWT_SECRET` environment variable. Never hardcoded in source.
- **Token expiry**: Access tokens expire after 24h (configurable via `JWT_EXPIRES_IN` env var). Expired tokens are rejected by auth middleware.
- **No password in responses**: The password hash is explicitly excluded from all API responses. Prisma `select` or `omit` is used to prevent accidental exposure.
- **Email uniqueness**: Enforced at the database level via `@unique` constraint, preventing duplicate accounts. The API returns a 409 error (not revealing whether an email exists via a generic error).
- **Error messages**: Auth error responses use generic messages ("Invalid credentials") to avoid leaking whether an email is registered (on login). Registration returns a specific 409 for duplicate emails (acceptable for MVP, can be made generic later).
- **Input validation**: All API inputs are validated with zod schemas before processing. Invalid inputs are rejected with 400 errors.
- **CORS**: Configured to allow only the specific frontend origin, not wildcard `*`.
- **Environment variables**: Sensitive values (JWT_SECRET, DATABASE_URL) are loaded from `.env` which is in `.gitignore`. `.env.example` contains only placeholder values.
- **Dependency security**: Use `bcryptjs` (pure JS) over `bcrypt` (native) to avoid native compilation supply-chain risks. Both are well-maintained.

## Quality Assurance

Acceptance criteria checklist to verify the implementation meets the defined requirements:

**KAN-17 — Project scaffolding and dev environment**:
- [ ] Backend project initialised with Node.js, Express, and TypeScript
- [ ] Frontend project initialised with React and Vite
- [ ] Linting and formatting configured (ESLint, Prettier)
- [ ] Both projects run locally with a single command (`npm run dev` from root)
- [ ] Project structure follows standard conventions (monorepo with `backend/` and `frontend/`)

**KAN-18 — Database schema and migrations**:
- [ ] Prisma schema defined with models for User, Project, Task, and Comment
- [ ] Relationships between models are correctly configured (foreign keys, cascade deletes)
- [ ] Migrations can be generated and applied with a single command (`npx prisma migrate dev`)
- [ ] SQLite database file is created and usable locally
- [ ] Seed script available for development data

**KAN-19 — Authentication infrastructure**:
- [x] JWT token generation on login/registration is implemented
- [x] Authentication middleware validates tokens on protected routes
- [x] Invalid or expired tokens return appropriate error responses (401)
- [ ] Password hashing is implemented securely (bcrypt, cost factor 12)
- [x] Token refresh or expiry strategy is defined (24h access token, re-login on expiry, refresh tokens documented as future improvement)

## Improvements (Out of Scope)

Potential improvements identified during planning that are not part of the current task:

- **Refresh token rotation**: Implement refresh tokens with httpOnly cookies for seamless token renewal without re-login
- **Rate limiting**: Add rate limiting on `/api/auth/register` and `/api/auth/login` endpoints to prevent brute-force attacks (e.g., `express-rate-limit`)
- **Docker setup**: Add `Dockerfile` and `docker-compose.yml` for containerised local development
- **API documentation**: Add Swagger/OpenAPI documentation at `/api-docs`
- **Structured logging**: Replace `console.log` with a structured logger (e.g., `pino`) for production-ready logging
- **Password strength**: Enhance password validation beyond minimum length (e.g., require mixed case, numbers, special characters)
- **Email verification**: Add email verification flow after registration
- **Account lockout**: Lock accounts after repeated failed login attempts
- **HTTPS in development**: Configure HTTPS for local development with self-signed certificates

## Changelog

| Date       | Change Description   |
| ---------- | -------------------- |
| 2026-05-12 | Initial plan created |
