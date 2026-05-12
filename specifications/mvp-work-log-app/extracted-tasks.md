# MVP Work-Log App - Extracted Tasks

## Workshop Summary

| Field | Value |
|---|---|
| Workshop Date | 2026-05-12 |
| Participants | User (product owner) |
| Source Materials | Direct requirements brief |
| Total Epics | 2 |
| Total Stories | 17 |

## Epics Overview

| # | Epic Title | Stories Count | Priority |
|---|-----------|---------------|----------|
| 1 | MVP Work-Log Application | 14 | Critical |
| 2 | Project Setup & Infrastructure | 3 | Critical |

## Epic 1: MVP Work-Log Application

**Business Description**: Deliver a minimum viable work-log application that allows users to register, manage projects, create and track tasks with status workflows, and collaborate through comments. The application provides both a Kanban board and a filterable list view for task management.

**Success Criteria**:
- Users can register, log in, and manage their own projects and tasks end-to-end
- Tasks can be tracked through a To Do → In Progress → Done workflow via drag-and-drop on a Kanban board
- Team members can collaborate on tasks through comments and assignee tracking

### Story 1.1: User can register a new account

**User Story**: As a new user, I want to create an account with my credentials so that I can access the work-log application.

**Acceptance Criteria**:
- [ ] User can navigate to a registration page
- [ ] User provides email and password to register
- [ ] Password must meet minimum strength requirements (e.g., 8+ characters)
- [ ] Duplicate email addresses are rejected with a clear error message
- [ ] After successful registration, user is redirected to the login page or automatically logged in

**High-Level Technical Notes**: JWT-based authentication discussed. Backend: Node.js + Express + TypeScript. Database: SQLite via Prisma.

**Priority**: Critical

### Story 1.2: User can log in and log out

**User Story**: As a registered user, I want to log in with my credentials and log out when done so that my account remains secure.

**Acceptance Criteria**:
- [ ] User can log in with email and password
- [ ] Invalid credentials show a clear error message
- [ ] Successful login redirects to the projects dashboard
- [ ] User can log out from any page
- [ ] After logout, protected pages are no longer accessible

**High-Level Technical Notes**: JWT tokens for session management. Frontend: React + Vite.

**Priority**: Critical

### Story 1.3: User can create a project

**User Story**: As a logged-in user, I want to create a new project so that I can organise my tasks under it.

**Acceptance Criteria**:
- [ ] User can create a project by providing a project name
- [ ] Project name is required and cannot be empty
- [ ] Newly created project appears in the projects list immediately

**High-Level Technical Notes**: None

**Priority**: High

### Story 1.4: User can view list of projects

**User Story**: As a logged-in user, I want to see all my projects in a list so that I can navigate to the one I want to work on.

**Acceptance Criteria**:
- [ ] User sees a list of all projects they have access to
- [ ] Each project entry shows the project name
- [ ] User can click a project to navigate to its task board
- [ ] When the user has no projects, an empty state message is shown with guidance to create one

**High-Level Technical Notes**: None

**Priority**: High

### Story 1.5: User can delete a project

**User Story**: As a project owner, I want to delete a project so that I can remove projects I no longer need.

**Acceptance Criteria**:
- [ ] User can delete a project from the projects list
- [ ] A confirmation prompt is shown before deletion
- [ ] Deleting a project removes all associated tasks and comments
- [ ] Deleted project no longer appears in the projects list

**High-Level Technical Notes**: None

**Priority**: Medium

### Story 1.6: User can create a task in a project

**User Story**: As a logged-in user, I want to create a task within a project so that I can track a piece of work.

**Acceptance Criteria**:
- [ ] User can create a task with a title (required), description (optional), priority, and assignee
- [ ] New tasks default to "To Do" status
- [ ] Priority options are available (e.g., Low, Medium, High, Critical)
- [ ] Assignee can be selected from registered users
- [ ] If no other users are registered, the assignee field is empty or shows only the current user
- [ ] Newly created task appears on the Kanban board and list view immediately

**High-Level Technical Notes**: None

**Priority**: High

### Story 1.7: User can view and edit task details

**User Story**: As a logged-in user, I want to view a task's full details and edit its fields so that I can keep task information up to date.

**Acceptance Criteria**:
- [ ] User can open a task detail view showing title, description, status, priority, assignee, and comments
- [ ] User can edit the task title, description, priority, and assignee
- [ ] User can change the task status from the detail view
- [ ] Changes are saved and reflected immediately in board and list views

**High-Level Technical Notes**: None

**Priority**: High

### Story 1.8: User can delete a task

**User Story**: As a logged-in user, I want to delete a task so that I can remove tasks that are no longer relevant.

**Acceptance Criteria**:
- [ ] User can delete a task from the task detail view or list view
- [ ] A confirmation prompt is shown before deletion
- [ ] Deleted task is removed from both Kanban board and list view
- [ ] Associated comments are deleted with the task

**High-Level Technical Notes**: None

**Priority**: Medium

### Story 1.9: User can view tasks on a Kanban board

**User Story**: As a logged-in user, I want to see all tasks in a project displayed as a Kanban board so that I can visualise the workflow at a glance.

**Acceptance Criteria**:
- [ ] Tasks are displayed in three columns: To Do, In Progress, Done
- [ ] Each task card shows the title, priority, and assignee
- [ ] The board updates in real time when tasks are added, moved, or deleted
- [ ] When a project has no tasks, the board shows an empty state with guidance to create the first task

**High-Level Technical Notes**: Frontend: React + Vite.

**Priority**: High

### Story 1.10: User can move tasks between columns via drag-and-drop

**User Story**: As a logged-in user, I want to drag a task card from one column to another on the Kanban board so that I can quickly update its status.

**Acceptance Criteria**:
- [ ] User can drag a task card from one status column to another
- [ ] Dropping a task in a new column updates its status in the database
- [ ] The status change is reflected immediately on the board
- [ ] The task detail view and list view also reflect the updated status

**High-Level Technical Notes**: None

**Priority**: High

### Story 1.11: User can view tasks in a filterable list view

**User Story**: As a logged-in user, I want to view tasks in a list format with filters so that I can find specific tasks quickly.

**Acceptance Criteria**:
- [ ] User can switch between Kanban board view and list view
- [ ] List view shows task title, status, priority, and assignee
- [ ] User can filter tasks by status
- [ ] User can filter tasks by priority
- [ ] User can filter tasks by assignee
- [ ] When active filters match no tasks, a "no results" message is shown with option to clear filters

**High-Level Technical Notes**: None

**Priority**: High

### Story 1.12: User can add comments to a task

**User Story**: As a logged-in user, I want to add comments to a task so that I can communicate about the work with my team.

**Acceptance Criteria**:
- [ ] User can add a text comment from the task detail view
- [ ] Comments display the author name and timestamp
- [ ] Comments are listed in chronological order
- [ ] New comments appear immediately after submission
- [ ] When a task has no comments, an empty state message is shown (e.g., "No comments yet")

**High-Level Technical Notes**: None

**Priority**: Medium

### Story 1.13: User can edit project details

**User Story**: As a project owner, I want to edit my project's name so that I can correct mistakes or reflect changes in scope.

**Acceptance Criteria**:
- [ ] User can edit the project name from the project settings or project list
- [ ] Project name is required and cannot be empty
- [ ] Updated project name is reflected everywhere immediately

**High-Level Technical Notes**: None

**Priority**: Medium

### Story 1.14: User can edit and delete own comments

**User Story**: As a logged-in user, I want to edit or delete my own comments so that I can fix typos or remove outdated information.

**Acceptance Criteria**:
- [ ] User can edit their own comments on a task
- [ ] User can delete their own comments on a task
- [ ] Users cannot edit or delete comments authored by other users
- [ ] A confirmation prompt is shown before deleting a comment
- [ ] Edited comments show an "edited" indicator

**High-Level Technical Notes**: None

**Priority**: Medium

## Epic 2: Project Setup & Infrastructure

**Business Description**: Set up the technical foundation for the MVP work-log application, including project scaffolding, database configuration, and authentication infrastructure. This epic must be completed before any feature work can begin.

**Success Criteria**:
- Backend and frontend projects are runnable locally with a single command
- Database schema supports all planned entities (users, projects, tasks, comments)
- Authentication middleware is functional and can protect API routes

### Story 2.1: Project scaffolding and dev environment

**User Story**: As a developer, I want the backend and frontend projects initialised with proper tooling so that I can start building features immediately.

**Acceptance Criteria**:
- [ ] Backend project initialised with Node.js, Express, and TypeScript
- [ ] Frontend project initialised with React and Vite
- [ ] Linting and formatting configured (ESLint, Prettier)
- [ ] Both projects run locally with a single command
- [ ] Project structure follows standard conventions

**High-Level Technical Notes**: Monorepo or separate repos — team decision. Node.js + Express + TypeScript backend, React + Vite frontend.

**Priority**: Critical

### Story 2.2: Database schema and migrations

**User Story**: As a developer, I want the database schema defined and migrations runnable so that the data layer is ready for feature development.

**Acceptance Criteria**:
- [ ] Prisma schema defined with models for User, Project, Task, and Comment
- [ ] Relationships between models are correctly configured
- [ ] Migrations can be generated and applied with a single command
- [ ] SQLite database file is created and usable locally
- [ ] Seed script available for development data (optional)

**High-Level Technical Notes**: SQLite via Prisma ORM as discussed.

**Priority**: Critical

### Story 2.3: Authentication infrastructure

**User Story**: As a developer, I want JWT-based authentication middleware in place so that I can protect API routes and identify users.

**Acceptance Criteria**:
- [ ] JWT token generation on login/registration is implemented
- [ ] Authentication middleware validates tokens on protected routes
- [ ] Invalid or expired tokens return appropriate error responses
- [ ] Password hashing is implemented securely
- [ ] Token refresh or expiry strategy is defined

**High-Level Technical Notes**: JWT auth as discussed. Secure password hashing (bcrypt or similar).

**Priority**: Critical

## Dependencies

| Task | Depends On | Type | Notes |
|------|-----------|------|-------|
| Story 1.3 | Story 1.1, 1.2 | Blocked by | User must be authenticated to create projects |
| Epic 1 | Epic 2 | Blocked by | Project setup must be complete before feature development |
| Story 2.2 | Story 2.1 | Blocked by | Project must be scaffolded before database setup |
| Story 2.3 | Story 2.1 | Blocked by | Project must be scaffolded before auth infrastructure |
| Story 1.4 | Story 1.3 | Blocked by | Projects must exist to be listed |
| Story 1.5 | Story 1.4 | Blocked by | Projects must be visible to be deleted |
| Story 1.6 | Story 1.3 | Blocked by | A project must exist before tasks can be created |
| Story 1.7 | Story 1.6 | Blocked by | Tasks must exist to be viewed/edited |
| Story 1.8 | Story 1.6 | Blocked by | Tasks must exist to be deleted |
| Story 1.9 | Story 1.6 | Blocked by | Tasks must exist to be displayed on the board |
| Story 1.10 | Story 1.9 | Blocked by | Kanban board must be implemented before drag-and-drop |
| Story 1.11 | Story 1.6 | Blocked by | Tasks must exist to be listed and filtered |
| Story 1.12 | Story 1.7 | Blocked by | Task detail view must exist before comments can be added |
| Story 1.13 | Story 1.3 | Blocked by | Projects must exist to be edited |
| Story 1.14 | Story 1.12 | Blocked by | Comments must exist to be edited/deleted |

## Assumptions

| # | Assumption | Confidence | Impact if Wrong |
|---|-----------|------------|-----------------|
| 1 | All registered users can see and be assigned to tasks in any project (no role-based access control) | Medium | Would need a permissions/roles system and project membership model |
| 2 | "Delete" is a hard delete (not soft delete / archive) | Medium | Would need an archived state and restore functionality |
| 3 | Task statuses are fixed to To Do / In Progress / Done (not configurable) | High | Would need a workflow configuration feature |
| 4 | No real-time collaboration (changes require page refresh to appear for other users) | Medium | Would need WebSocket integration for live updates |

## Out of Scope

Items explicitly excluded from this task breakdown:
- Sprints and sprint planning
- File attachments on tasks
- Notifications (email or in-app)
- Organisations / multi-tenancy
- Role-based access control
- Task ordering / sorting within columns
- Search functionality
- User profile management
