# User Registration (Frontend) â€” Implementation Plan

## Task Details

| Field            | Value                                                                 |
| ---------------- | --------------------------------------------------------------------- |
| Jira ID          | KAN-2                                                                 |
| Title            | User can register a new account                                       |
| Description      | Implement the frontend registration page with shared auth infrastructure (context, routing, API client) that will also be reused by KAN-3 (Login) |
| Priority         | High                                                                  |
| Related Research | [kan-16.plan.md](./kan-16.plan.md), [jira-tasks.md](./jira-tasks.md) |

## Proposed Solution

A registration page built with plain React controlled components, connected to the existing backend `POST /api/auth/register` endpoint. The page is part of a new routing and auth infrastructure layer that establishes patterns for all future authenticated frontend features.

**Auth infrastructure** â€” React Context stores the current user and JWT token. The token is persisted in `localStorage` so the session survives page reloads. On initial load, the `AuthProvider` checks for a stored token and validates it via `GET /api/auth/me`. A `ProtectedRoute` wrapper redirects unauthenticated users to the login page.

**API client** â€” A thin `fetch` wrapper that automatically attaches `Content-Type` and `Authorization` headers, parses JSON responses, and throws typed errors for non-2xx status codes. No external HTTP library needed for MVP.

**Routing** â€” React Router v7 (`react-router`) provides `BrowserRouter`, `Routes`, `Route`, and `useNavigate`. Routes defined in `App.tsx`:

| Path         | Component        | Auth Required |
| ------------ | ---------------- | ------------- |
| `/register`  | `RegisterPage`   | No (guest only â€” redirects to `/dashboard` if already logged in) |
| `/login`     | Placeholder      | No (KAN-3 will implement) |
| `/dashboard` | `DashboardPage`  | Yes (protected) |
| `/`          | Redirect â†’ `/dashboard` | â€” |

**Registration form** â€” Three fields (name, email, password) with client-side validation matching backend rules (email format, password â‰¥ 8 chars, name non-empty). On submit, calls the API, stores the token and user in auth context, and redirects to `/dashboard`. Backend errors (409 duplicate email, 400 validation) are displayed inline.

**File structure**:

```
frontend/src/
â”œâ”€â”€ main.tsx                    [MODIFY] â€” wrap app in BrowserRouter + AuthProvider
â”œâ”€â”€ App.tsx                     [MODIFY] â€” replace template content with route definitions
â”œâ”€â”€ App.css                     [MODIFY] â€” replace with minimal layout styles
â”œâ”€â”€ index.css                   [MODIFY] â€” keep only CSS reset / base styles
â”œâ”€â”€ lib/
â”‚   â”œâ”€â”€ api-client.ts           [CREATE] â€” fetch wrapper with auth headers
â”‚   â””â”€â”€ api-client.test.ts      [CREATE] â€” API client unit tests
â”œâ”€â”€ auth/
â”‚   â”œâ”€â”€ auth.types.ts           [CREATE] â€” User, AuthResponse, ApiError types
â”‚   â”œâ”€â”€ auth-context.tsx        [CREATE] â€” AuthContext + AuthProvider + useAuth hook
â”‚   â”œâ”€â”€ auth-context.test.tsx   [CREATE] â€” auth context unit tests
â”‚   â”œâ”€â”€ protected-route.tsx     [CREATE] â€” redirect wrapper for authenticated routes
â”‚   â”œâ”€â”€ register-page.tsx       [CREATE] â€” registration form page
â”‚   â””â”€â”€ register-page.test.tsx  [CREATE] â€” registration page component tests
â”œâ”€â”€ dashboard/
â”‚   â””â”€â”€ dashboard-page.tsx      [CREATE] â€” placeholder protected page
```

## Current Implementation Analysis

### Already Implemented

- React 19 + Vite + TypeScript project scaffolded in `frontend/`
- Vite proxy configured: `/api` â†’ `http://localhost:3000`
- ESLint + Prettier configured with TypeScript and React plugins
- Default Vite template files exist (`App.tsx`, `main.tsx`, `index.css`, `App.css`)
- Backend auth API fully implemented (`POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`)

### To Be Modified

- `frontend/package.json` â€” add `react-router` and testing dependencies, update `test` script
- `frontend/vite.config.ts` â€” add Vitest configuration
- `frontend/src/main.tsx` â€” wrap app in `BrowserRouter` and `AuthProvider`
- `frontend/src/App.tsx` â€” replace template content with route definitions
- `frontend/src/App.css` â€” replace with minimal layout styles
- `frontend/src/index.css` â€” strip to CSS reset / base styles only

### To Be Created

- `frontend/src/lib/api-client.ts` â€” fetch wrapper
- `frontend/src/lib/api-client.test.ts` â€” API client tests
- `frontend/src/auth/auth.types.ts` â€” shared auth types
- `frontend/src/auth/auth-context.tsx` â€” AuthContext, AuthProvider, useAuth hook
- `frontend/src/auth/auth-context.test.tsx` â€” auth context tests
- `frontend/src/auth/protected-route.tsx` â€” protected route component
- `frontend/src/auth/register-page.tsx` â€” registration page with form
- `frontend/src/auth/register-page.test.tsx` â€” registration page tests
- `frontend/src/dashboard/dashboard-page.tsx` â€” placeholder dashboard

## Open Questions

| #   | Question                                                          | Answer                                                                                     | Status       |
| --- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------ |
| 1   | Should the registration page redirect away if user is already logged in? | Yes. If authenticated, redirect `/register` to `/dashboard` (guest-only route).            | âœ… Resolved  |
| 2   | Should we validate the stored token on initial page load?         | Yes. `AuthProvider` calls `GET /api/auth/me` on mount if a token exists in localStorage.   | âœ… Resolved  |
| 3   | Which React Router version?                                       | `react-router` v7 (latest, supports React 19, replaces `react-router-dom`).               | âœ… Resolved  |
| 4   | Should we add a login page placeholder?                           | Yes. Define the `/login` route with a minimal "Coming soon" message so navigation links work. The register page will link to it. KAN-3 replaces the placeholder. | âœ… Resolved  |
| 5   | Form library or plain controlled components?                      | Plain controlled components. No form library for MVP.                                      | âœ… Resolved  |
| 6   | Styling approach?                                                 | Plain CSS (one CSS file per page/component where needed). No UI library.                   | âœ… Resolved  |

## Technical Context

Project conventions, coding standards, and patterns discovered during planning. Downstream agents MUST read this section instead of re-discovering the same context.

### Project Instructions

- No `.instructions.md` files exist. Conventions are established by the KAN-16 plan and this plan.

### Architecture & Patterns

- **Monorepo**: Root `package.json` orchestrates `backend/` and `frontend/` via npm workspaces + `concurrently`
- **Frontend architecture**: Feature-based directory structure â€” each domain (`auth/`, `dashboard/`, `lib/`) has its own directory under `src/`
- **Naming conventions**:
  - Files: `kebab-case` (e.g., `auth-context.tsx`, `register-page.tsx`, `api-client.ts`)
  - Directories: `kebab-case`
  - Components: `PascalCase` (e.g., `RegisterPage`, `AuthProvider`)
  - Hooks: `camelCase` with `use` prefix (e.g., `useAuth`)
  - Types/Interfaces: `PascalCase` (e.g., `User`, `AuthContextType`)
- **Export style**: Named exports (no default exports) â€” consistent with ESLint `react-refresh` plugin expectations via `allowConstantExport: true`

### Tech Stack

- **Runtime**: Node.js (LTS)
- **Frontend framework**: React 19 + Vite 8 + TypeScript 6
- **Routing**: `react-router` v7 (latest)
- **Auth state**: React Context + `localStorage` for token persistence
- **API calls**: Native `fetch` with a thin typed wrapper
- **Forms**: Plain controlled components (no form library)
- **Styling**: Plain CSS â€” global reset in `index.css`, component styles co-located
- **Package manager**: npm (workspaces)

### Code Style & Standards

- **Formatter**: Prettier (shared root config) â€” single quotes, trailing commas, 2-space indent, 100 print width
- **Linter**: ESLint with TypeScript + React Hooks + React Refresh plugins, Prettier compat
- **Import conventions**: Relative imports within a feature module (e.g., `./auth.types`), relative from `src/` root for cross-module (e.g., `../lib/api-client`)

### Testing Patterns

- **Test framework**: Vitest (configured via `vite.config.ts` with `jsdom` environment)
- **Component testing**: `@testing-library/react` + `@testing-library/jest-dom`
- **Test file naming**: `*.test.ts` / `*.test.tsx` co-located alongside source files
- **Mocking**: Vitest `vi.fn()` / `vi.mock()` for mocking `fetch` and context providers
- **Test commands**: `npm test` in `frontend/` runs `vitest run`

### Backend API Contract

Endpoints consumed by this feature:

**`POST /api/auth/register`**
- Request body: `{ email: string, password: string, name: string }`
- 201 success: `{ token: string, user: { id, email, name, createdAt, updatedAt } }`
- 409 duplicate email: `{ statusCode: 409, error: "Conflict", message: "Email already exists" }`
- 400 validation error: `{ statusCode: 400, error: "Bad Request", message: "Invalid input data", details: { email?: string[], password?: string[], name?: string[] } }`

**`GET /api/auth/me`** (protected, `Authorization: Bearer <token>`)
- 200 success: `{ id, email, name, createdAt, updatedAt }`
- 401 unauthorized: `{ statusCode: 401, error: "Unauthorized", message: "..." }`

### Additional Context

- **Vite proxy**: `/api` requests are forwarded to `http://localhost:3000` during development â€” API calls use relative paths (e.g., `/api/auth/register`), no absolute URLs
- **Port conventions**: Backend on `3000`, Frontend on `5173`
- **Existing CSS**: Vite template CSS (`index.css`, `App.css`) will be replaced with minimal styles

## Implementation Plan

### Phase 1: Dependencies & Testing Infrastructure

#### Task 1.1 â€” [MODIFY] Install runtime dependencies

**Description**: Install `react-router` for client-side routing. This is the only runtime dependency needed.

**Definition of Done**:

- [x] `react-router` v7+ is listed in `dependencies` in `frontend/package.json`
- [x] `npm install` completes without errors

#### Task 1.2 â€” [MODIFY] Install testing dependencies and configure Vitest

**Description**: Install Vitest, jsdom, and Testing Library packages. Configure Vitest in `vite.config.ts` with jsdom environment. Update the `test` script in `package.json`.

**Definition of Done**:

- [x] `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom` are listed in `devDependencies`
- [x] `vite.config.ts` includes Vitest configuration with `environment: 'jsdom'` and `globals: true`
- [x] `frontend/tsconfig.app.json` includes Vitest global types (or a `vitest-setup.ts` file imports `@testing-library/jest-dom`)
- [x] `package.json` `test` script is updated to `vitest run`
- [x] Running `npm test` in `frontend/` executes Vitest (passes with 0 tests)

### Phase 2: Auth Shared Infrastructure

#### Task 2.1 â€” [CREATE] API client (`src/lib/api-client.ts`)

**Description**: Create a typed fetch wrapper that handles JSON serialization, auth headers, and error parsing. This is the single point through which all API calls flow.

**Behaviour**:
- `apiClient.post<T>(url, body)` / `apiClient.get<T>(url)` â€” generic typed methods
- Automatically sets `Content-Type: application/json`
- Reads token from `localStorage` (`auth_token` key) and sets `Authorization: Bearer <token>` header if present
- For non-2xx responses, throws an `ApiError` object with `statusCode`, `message`, and optional `details`
- For network failures, throws an `ApiError` with `statusCode: 0` and a generic network error message

**Definition of Done**:

- [x] `frontend/src/lib/api-client.ts` exports `get<T>(url)` and `post<T>(url, body)` functions
- [x] Requests include `Content-Type: application/json` header
- [x] If a token exists in `localStorage` under key `auth_token`, requests include `Authorization: Bearer <token>` header
- [x] Successful responses (2xx) return parsed JSON typed as `T`
- [x] Non-2xx responses throw an `ApiError` with `statusCode`, `message`, and `details` parsed from the response body
- [x] Network errors (fetch throws) are caught and re-thrown as `ApiError` with `statusCode: 0`

#### Task 2.2 â€” [CREATE] Auth types (`src/auth/auth.types.ts`)

**Description**: Define TypeScript types shared across all auth-related components: `User`, `AuthResponse`, `AuthContextType`.

**Definition of Done**:

- [x] `User` type defined with fields: `id: string`, `email: string`, `name: string`
- [x] `AuthResponse` type defined with fields: `token: string`, `user: User`
- [x] `AuthContextType` interface defined with: `user: User | null`, `token: string | null`, `isAuthenticated: boolean`, `isLoading: boolean`, `login(token: string, user: User): void`, `logout(): void`
- [x] All types are named exports

#### Task 2.3 â€” [CREATE] Auth context and provider (`src/auth/auth-context.tsx`)

**Description**: Create the `AuthContext`, `AuthProvider` component, and `useAuth` hook. The provider manages authentication state, persists the token in `localStorage`, and validates existing tokens on mount by calling `GET /api/auth/me`.

**Behaviour**:
- On mount: check `localStorage` for `auth_token`. If found, set `isLoading: true`, call `GET /api/auth/me`. On success, populate user state. On failure (401 or network error), clear the token from storage and state.
- `login(token, user)`: save token to `localStorage`, set user and token in state.
- `logout()`: remove token from `localStorage`, clear user and token from state.

**Definition of Done**:

- [x] `AuthContext` is created with `React.createContext`
- [x] `AuthProvider` component wraps children and provides auth state
- [x] `useAuth()` hook returns the context value and throws if used outside `AuthProvider`
- [x] On mount, provider checks `localStorage` for existing token and validates via `GET /api/auth/me`
- [x] While validating on mount, `isLoading` is `true`; after resolution, `isLoading` is `false`
- [x] `login()` stores token in `localStorage` and updates state
- [x] `logout()` removes token from `localStorage` and clears state
- [x] `isAuthenticated` is derived from `user !== null`
- [x] localStorage key is `auth_token`

#### Task 2.4 â€” [CREATE] Protected route component (`src/auth/protected-route.tsx`)

**Description**: Create a wrapper component that checks auth state and redirects unauthenticated users to `/login`. Shows a loading indicator while auth state is being resolved.

**Definition of Done**:

- [x] `ProtectedRoute` component renders an `<Outlet />` (from react-router) if user is authenticated
- [x] If `isLoading` is `true`, renders a loading indicator (simple text like "Loading...")
- [x] If not loading and not authenticated, redirects to `/login` using `<Navigate to="/login" replace />`

### Phase 3: Routing & App Shell

#### Task 3.1 â€” [MODIFY] Update `main.tsx` to add providers

**Description**: Wrap the `<App />` component in `<BrowserRouter>` and `<AuthProvider>` in the application entry point.

**Definition of Done**:

- [x] `main.tsx` imports and wraps `<App />` with `<BrowserRouter>` from `react-router`
- [x] `main.tsx` imports and wraps `<App />` with `<AuthProvider>` (inside BrowserRouter so auth can use navigation)
- [x] `<StrictMode>` remains as the outermost wrapper
- [x] Application renders without errors

#### Task 3.2 â€” [CREATE] Dashboard placeholder page (`src/dashboard/dashboard-page.tsx`)

**Description**: Create a minimal placeholder page for the projects dashboard. It only needs to display a heading and the logged-in user's name. This is the redirect target after successful registration.

**Definition of Done**:

- [x] `DashboardPage` component renders a heading (e.g., "Dashboard")
- [x] Displays the current user's name from `useAuth()` context (e.g., "Welcome, {name}")
- [x] Includes a logout button that calls `auth.logout()` and navigates to `/login`
- [x] Component is a named export

#### Task 3.3 â€” [MODIFY] Replace `App.tsx` with route definitions

**Description**: Replace the default Vite template content in `App.tsx` with React Router route definitions. Define all application routes.

**Routes**:
| Path         | Component                     | Notes                    |
| ------------ | ----------------------------- | ------------------------ |
| `/`          | `<Navigate to="/dashboard" />` | Index redirect          |
| `/register`  | `<RegisterPage />`            | Guest-only (redirect if logged in) |
| `/login`     | Inline placeholder            | "Login coming soon" text for KAN-3 |
| `/dashboard` | `<ProtectedRoute>` â†’ `<DashboardPage />` | Protected            |

**Definition of Done**:

- [x] `App.tsx` renders `<Routes>` with all four routes defined
- [x] `/` redirects to `/dashboard`
- [x] `/register` renders `RegisterPage`
- [x] `/login` renders a placeholder element with text indicating login is coming soon
- [x] `/dashboard` is wrapped in `ProtectedRoute` and renders `DashboardPage`
- [x] Old Vite template content (logos, counter) is removed
- [x] Old imports (`reactLogo`, `viteLogo`, `heroImg`) are removed

#### Task 3.4 â€” [MODIFY] Replace CSS files with minimal styles

**Description**: Replace the Vite template CSS with minimal application styles. Keep global reset/base styles in `index.css` and minimal layout styles in `App.css`.

**Definition of Done**:

- [x] `index.css` contains only a CSS reset / base styles (box-sizing, font family, basic body styles)
- [x] `App.css` contains minimal layout styles (centered content container, basic spacing)
- [x] All Vite template-specific styles (hero, counter, ticks, logos) are removed
- [x] Application renders cleanly without broken styles

### Phase 4: Registration Page

#### Task 4.1 â€” [CREATE] Registration page (`src/auth/register-page.tsx`)

**Description**: Create the registration page with a form containing name, email, and password fields. Includes client-side validation, API integration, error display, and redirect on success.

**Form fields**:
- `name` â€” text input, required, non-empty
- `email` â€” email input, required, valid email format
- `password` â€” password input, required, minimum 8 characters

**Behaviour**:
1. If user is already authenticated, redirect to `/dashboard` (guest-only route)
2. Client-side validation runs on submit â€” show inline field errors
3. On valid submit, call `POST /api/auth/register` via the API client
4. Disable the submit button and show loading state during the API call
5. On 201 success: call `auth.login(token, user)` from context, navigate to `/dashboard`
6. On 409 error: display "Email already exists" as a general form error
7. On 400 error: map `details.fieldErrors` to inline field errors
8. On network error: display a generic "Something went wrong" error
9. Link to `/login` ("Already have an account? Log in") below the form

**Definition of Done**:

- [x] `RegisterPage` component renders a registration form with `name`, `email`, and `password` fields
- [x] Each field has a visible `<label>` associated via `htmlFor`/`id`
- [x] Client-side validation: name is non-empty, email matches basic format, password is â‰¥ 8 characters
- [x] Validation errors display below each respective field
- [x] Submit button is disabled and shows loading text while the API call is in progress
- [x] On successful registration (201), token and user are stored via `auth.login()` and user is navigated to `/dashboard`
- [x] On 409 response, "Email already exists" is displayed as a form-level error
- [x] On 400 response with field errors, errors are mapped to the respective form fields
- [x] On network/unexpected errors, a generic error message is displayed
- [x] If user is already authenticated, the page redirects to `/dashboard`
- [x] A "Already have an account? Log in" link navigates to `/login`
- [x] Form uses `<form>` element with `onSubmit` handler (not click handler on button)
- [x] The form is accessible: labels are associated with inputs, errors are announced (e.g., via `aria-describedby` or `role="alert"`)

### Phase 5: Testing

#### Task 5.1 â€” [CREATE] API client tests (`src/lib/api-client.test.ts`)

**Description**: Unit tests for the API client covering successful requests, error responses, auth header injection, and network failures.

**Definition of Done**:

- [x] Test: `get()` makes a GET request to the provided URL and returns parsed JSON
- [x] Test: `post()` makes a POST request with JSON body and returns parsed JSON
- [x] Test: token from `localStorage` is included as `Authorization: Bearer <token>` header
- [x] Test: requests without a stored token omit the `Authorization` header
- [x] Test: non-2xx responses throw `ApiError` with `statusCode` and `message`
- [x] Test: network errors throw `ApiError` with `statusCode: 0`
- [x] All tests pass with `npm test`

#### Task 5.2 â€” [CREATE] Auth context tests (`src/auth/auth-context.test.tsx`)

**Description**: Unit tests for the AuthProvider and useAuth hook covering login, logout, token persistence, and mount-time token validation.

**Definition of Done**:

- [x] Test: `useAuth()` throws when used outside `AuthProvider`
- [x] Test: initial state has `user: null`, `isAuthenticated: false`
- [x] Test: calling `login(token, user)` updates state and stores token in `localStorage`
- [x] Test: calling `logout()` clears state and removes token from `localStorage`
- [x] Test: on mount with a valid token in `localStorage`, provider calls `/api/auth/me` and populates user
- [x] Test: on mount with an invalid/expired token, provider clears the token and sets `user: null`
- [x] All tests pass with `npm test`

#### Task 5.3 â€” [CREATE] Registration page tests (`src/auth/register-page.test.tsx`)

**Description**: Component tests for the registration page covering form rendering, validation, successful registration, and error handling.

**Definition of Done**:

- [x] Test: form renders with name, email, password fields and a submit button
- [x] Test: submitting with empty fields shows validation errors
- [x] Test: submitting with a short password (< 8 chars) shows a password validation error
- [x] Test: successful registration calls the API, stores auth state, and navigates to `/dashboard`
- [x] Test: duplicate email (409 response) shows "Email already exists" error
- [x] Test: network error shows a generic error message
- [x] All tests pass with `npm test`

### Phase 6: Final Verification

#### Task 6.1 â€” Verify lint, build, and tests pass

**Description**: Run all verification commands from the `frontend/` directory to ensure everything works together.

**Definition of Done**:

- [x] `npm run lint` in `frontend/` passes with zero errors
- [x] `npm run build` in `frontend/` produces a production build without errors
- [x] `npm run test` in `frontend/` passes all tests
- [x] No TypeScript compilation errors

#### Task 6.2 â€” [REUSE] Code review

**Description**: Full code review of all changes using `tsh-code-reviewer` agent via `tsh-review.prompt.md`. Include running E2E smoke test as part of the review (manual navigation: open app â†’ go to `/register` â†’ fill form â†’ submit â†’ verify redirect to dashboard).

**Definition of Done**:

- [x] Code review completed with no blocking issues
- [x] All review findings addressed

## Security Considerations

- **Token storage**: JWT stored in `localStorage`. Acceptable for MVP. Future improvement: use `httpOnly` cookies to mitigate XSS token theft.
- **No token in URL**: Token is never included in URLs or query parameters.
- **Password field**: Uses `<input type="password">` â€” value is masked in the UI and not exposed in DOM.
- **Client-side validation**: Mirrors backend validation rules (email format, password â‰¥ 8 chars) but is NOT a security boundary â€” backend validation is the source of truth.
- **Error message privacy**: Registration 409 error reveals that an email is registered. Acceptable for MVP (matches backend design decision in KAN-16 plan). Future improvement: use generic error messages.
- **CSRF**: Not applicable â€” API uses `Authorization` header (not cookies), which is not automatically attached by the browser.
- **XSS**: React escapes rendered content by default. No use of `dangerouslySetInnerHTML`. API error messages are rendered as text content, not HTML.

## Quality Assurance

Acceptance criteria checklist to verify the implementation meets the defined requirements:

**User can navigate to a registration page**:
- [x] Visiting `/register` in the browser renders the registration form
- [x] The registration page is accessible without being logged in

**User provides email, password, and name to register**:
- [x] Form has three input fields: name, email, password
- [x] All fields have associated labels
- [x] Form submits data to `POST /api/auth/register`

**Password must meet minimum strength requirements (8+ characters)**:
- [x] Submitting a password shorter than 8 characters shows a validation error
- [x] Validation error is displayed before the API call is made (client-side)

**Duplicate email addresses are rejected with a clear error message**:
- [x] Registering with an already-used email shows "Email already exists" error on the form
- [x] The error is visible and clearly associated with the form

**After successful registration, user is automatically logged in and redirected**:
- [x] After successful registration, user is redirected to `/dashboard`
- [x] The dashboard shows the user's name (proving the user is logged in)
- [x] Refreshing the page on `/dashboard` keeps the user logged in (token persisted)
- [x] The auth token is stored in `localStorage`

**Shared auth infrastructure (for KAN-3 reuse)**:
- [x] `AuthProvider` is mounted at the application root
- [x] `useAuth()` hook is available throughout the app
- [x] `ProtectedRoute` redirects unauthenticated users to `/login`
- [x] API client automatically attaches auth token to requests
- [x] React Router is configured with route definitions

## Improvements (Out of Scope)

Potential improvements identified during planning that are not part of this task:

- **Login page (KAN-3)**: Full login form â€” replace the `/login` placeholder
- **httpOnly cookie tokens**: Move token from `localStorage` to `httpOnly` cookies to mitigate XSS
- **Password strength meter**: Visual indicator of password strength beyond the minimum length check
- **Email format validation**: More rigorous email validation (currently basic HTML5 `type="email"` validation)
- **Form library**: Adopt React Hook Form or similar for complex forms in later features
- **State management**: If auth state needs to be shared with many components, consider Zustand or Jotai over React Context
- **Loading skeletons**: Replace "Loading..." text with skeleton screens
- **Remember me**: Configurable session persistence (localStorage vs sessionStorage)
- **Error boundary**: Global error boundary for unhandled React errors
- **Rate limiting feedback**: Show "too many attempts" messages if backend adds rate limiting

## Changelog

| Date       | Change Description   |
| ---------- | -------------------- |
| 2026-05-12 | Initial plan created |

